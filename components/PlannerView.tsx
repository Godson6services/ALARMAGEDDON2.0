import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Task } from '../types';
import { getTasks, addTask, updateTask, deleteTask, deleteCompletedTasksByDate } from '../services/db';
import { PlusIcon, EditIcon, TrashIcon } from './icons';
import TaskModal from './TaskModal';
import TaskCompletionModal from './TaskCompletionModal';
import { playAlarmSound, stopAlarmSound } from '../services/audio';

const PlannerView: React.FC = () => {
    const { t } = useAppContext();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [ringingTask, setRingingTask] = useState<Task | null>(null);

    const todayStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    const fetchTasks = useCallback(async () => {
        const tasksFromDB = await getTasks(todayStr);
        setTasks(tasksFromDB.sort((a, b) => a.startTime.localeCompare(b.startTime)));
    }, [todayStr]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);
    
    // Check for task alarms
    useEffect(() => {
        const checkTasks = () => {
            if (ringingTask) return;

            const now = new Date();
            // Compare time and check if it's not completed and not snoozed past the current time
            const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            
            for (const task of tasks) {
                const taskEndTime = new Date(`${task.date}T${task.startTime}`);
                taskEndTime.setMinutes(taskEndTime.getMinutes() + task.duration);

                const taskEndTimeStr = `${String(taskEndTime.getHours()).padStart(2, '0')}:${String(taskEndTime.getMinutes()).padStart(2, '0')}`;

                if (!task.completed && taskEndTimeStr === currentTime && (!task.snoozedUntil || new Date(task.snoozedUntil) < now)) {
                    setRingingTask(task);
                    playAlarmSound(task.sound, { loop: true, vibrate: true });
                    break;
                }
            }
        };

        const intervalId = setInterval(checkTasks, 1000);
        return () => clearInterval(intervalId);
    }, [tasks, ringingTask]);

    const handleOpenModal = (task: Task | null) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };

    const handleSaveTask = async (taskData: Omit<Task, 'id' | 'date' | 'completed'> & { id?: number }) => {
        if (taskData.id) {
            const existingTask = tasks.find(t => t.id === taskData.id);
            if(existingTask) {
                 await updateTask({ ...existingTask, ...taskData });
            }
        } else {
            // Destructure to remove the 'id: undefined' property which causes an IndexedDB error
            const { id, ...newTaskData } = taskData;
            await addTask({ ...newTaskData, date: todayStr });
        }
        fetchTasks();
        handleCloseModal();
    };

    const handleDeleteTask = async (id: number) => {
        if (window.confirm(t('Are you sure you want to delete this task?'))) {
          await deleteTask(id);
          fetchTasks();
        }
    };

    const handleToggleComplete = async (task: Task) => {
        await updateTask({ ...task, completed: !task.completed });
        fetchTasks();
    };

    const handleStopRinging = () => {
        stopAlarmSound();
        if (ringingTask) {
            handleToggleComplete(ringingTask); // Mark as complete when stopped
            setRingingTask(null);
        }
    };

    const handleSnooze = async () => {
        if (ringingTask) {
            stopAlarmSound();
            const snoozedUntil = new Date();
            snoozedUntil.setMinutes(snoozedUntil.getMinutes() + 5);
            await updateTask({ ...ringingTask, snoozedUntil: snoozedUntil.toISOString() });
            setRingingTask(null);
            fetchTasks(); // To get updated snooze status
        }
    };
    
    const handleClearAllTasks = async () => {
        // This function will be implemented based on another user request
        console.log("Clearing all tasks...");
    };

    const handleDeleteCompletedTasks = async () => {
        if (window.confirm(t('delete_completed_tasks_confirmation'))) {
            await deleteCompletedTasksByDate(todayStr);
            fetchTasks();
        }
    };

    const completedTasksCount = tasks.filter(t => t.completed).length;

    return (
        <div className="flex flex-col items-center">
            {isModalOpen && <TaskModal task={editingTask} onSave={handleSaveTask} onClose={handleCloseModal} />}
            {ringingTask && <TaskCompletionModal task={ringingTask} onStop={handleStopRinging} onSnooze={handleSnooze} />}
            
            <h2 className="text-3xl font-bold mb-4">{t('today')}</h2>
            
            <div className="w-full max-w-md mb-6 p-4 bg-[var(--bg-secondary)] rounded-xl">
                <div className="flex justify-between items-center">
                    <p className="text-lg font-medium">{t('progress')}</p>
                    <p className="font-bold">{completedTasksCount} / {tasks.length}</p>
                </div>
                <div className="w-full bg-[var(--bg-accent)] rounded-full h-2.5 mt-2">
                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${tasks.length > 0 ? (completedTasksCount / tasks.length) * 100 : 0}%` }}></div>
                </div>
            </div>

            <div className="w-full max-w-md space-y-4">
                {tasks.map(task => (
                    <div 
                        key={task.id} 
                        className={`bg-[var(--bg-secondary)] p-4 rounded-xl flex items-center transition-all duration-300 ${task.completed ? 'opacity-50' : ''} ${ringingTask?.id === task.id ? 'animate-pulse ring-2 ring-[var(--accent-glow)]' : ''}`}
                    >
                        <div className="flex items-center flex-1 min-w-0">
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => handleToggleComplete(task)}
                                className="w-6 h-6 rounded-full bg-[var(--bg-accent)] border-none mr-4 focus:ring-2 focus:ring-[var(--accent-glow)]"
                            />
                            <div>
                                <p className={`text-lg font-medium ${task.completed ? 'line-through' : ''}`}>{task.name}</p>
                                <p className="text-sm text-[var(--text-secondary)]">{`${task.startTime} - ${task.duration} min`}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                             <button onClick={() => handleOpenModal(task)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 rounded-full hover:bg-white/10 transition-colors">
                                <EditIcon className="w-5 h-5"/>
                            </button>
                            <button onClick={() => handleDeleteTask(task.id)} className="text-[var(--text-secondary)] hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-colors">
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                ))}

                {tasks.length === 0 && (
                    <p className="text-center text-[var(--text-secondary)] py-8">{t('no_tasks')}</p>
                )}
            </div>

            {tasks.length > 0 && (
                <div className="mt-8 flex space-x-4">
                    <button onClick={handleClearAllTasks} className="text-sm text-red-500 hover:underline">{t('clear_all_tasks')}</button>
                    {completedTasksCount > 0 && 
                        <button onClick={handleDeleteCompletedTasks} className="text-sm text-yellow-500 hover:underline">{t('delete_completed_tasks')}</button>
                    }
                </div>
            )}


            <button onClick={() => handleOpenModal(null)} className="fixed bottom-24 mb-4 right-4 bg-[var(--bg-accent)] p-4 rounded-full shadow-lg hover:scale-110 transition-transform">
                <PlusIcon className="w-8 h-8 text-[var(--text-primary)]"/>
            </button>
        </div>
    );
};

export default PlannerView;