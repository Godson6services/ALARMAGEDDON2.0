import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Task } from '../types';
import Button from './shared/Button';
import { SOUNDS } from '../constants';

interface TaskModalProps {
  task: Task | null;
  onSave: (taskData: Omit<Task, 'id' | 'date' | 'completed'> & { id?: number }) => void;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, onSave, onClose }) => {
  const { t } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(30);
  const [sound, setSound] = useState(task?.sound || SOUNDS[4]); // Default to Power Rise

  useEffect(() => {
    if (task) {
      setName(task.name);
      setStartTime(task.startTime);
      setDuration(task.duration);
      setSound(task.sound);
    }
  }, [task]);

  const handleSave = () => {
    if (!name.trim()) {
        alert(t('task_name_empty_warning'));
        return;
    }
    if(duration < 1 || duration > 480) {
        alert(t('duration_invalid_warning'));
        return;
    }
    onSave({ id: task?.id, name, startTime, duration, sound });
  };
  
  const handleCustomSoundUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('audio/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target?.result as string;
            setSound(dataUrl);
        };
        reader.readAsDataURL(file);
    }
  };

  const isCustomSound = !SOUNDS.includes(sound);

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ease-in-out animate-fade-in" 
        style={{ backdropFilter: 'blur(10px)' }}
        onClick={onClose}
    >
      <div 
        className="bg-[var(--bg-secondary)] rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-center text-[var(--text-primary)]">
            {task ? t('edit_task') : t('add_task')}
        </h2>
        
        <div>
            <label className="text-sm font-medium text-[var(--text-secondary)]">{t('task_name')}</label>
            <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]"
            />
        </div>
        
        <div className="flex space-x-4">
            <div className="flex-1">
                <label className="text-sm font-medium text-[var(--text-secondary)]">{t('start_time')}</label>
                <input 
                    type="time" 
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                    className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]"
                />
            </div>
            <div className="flex-1">
                 <label className="text-sm font-medium text-[var(--text-secondary)]">{t('duration')}</label>
                <input 
                    type="number" 
                    value={duration}
                    onChange={e => setDuration(parseInt(e.target.value, 10))}
                    min="1"
                    max="480"
                    className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]"
                />
            </div>
        </div>
        
        <div>
            <label className="text-sm font-medium text-[var(--text-secondary)]">{t('sound')}</label>
            <div className="flex items-center space-x-2 mt-1">
                <select value={isCustomSound ? 'custom' : sound} onChange={e => setSound(e.target.value)} className="w-full p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]">
                    {SOUNDS.map(s => <option key={s} value={s}>{s}</option>)}
                    <option value="custom" disabled={!isCustomSound}>{isCustomSound ? 'Custom Sound' : t('custom')}</option>
                </select>
                <input type="file" accept="audio/*" ref={fileInputRef} onChange={handleCustomSoundUpload} className="hidden" />
                <Button variant="secondary" onClick={() => fileInputRef.current?.click()} className="!py-3 !px-4 whitespace-nowrap">{t('import_sound')}</Button>
            </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
            <Button onClick={onClose} variant="secondary">{t('cancel')}</Button>
            <Button onClick={handleSave} variant="primary">{t('save')}</Button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
