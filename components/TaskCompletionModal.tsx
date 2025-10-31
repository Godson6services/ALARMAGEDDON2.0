import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Task } from '../types';
import Button from './shared/Button';

interface TaskCompletionModalProps {
  task: Task;
  onStop: () => void;
  onSnooze: () => void;
}

const TaskCompletionModal: React.FC<TaskCompletionModalProps> = ({ task, onStop, onSnooze }) => {
  const { t } = useAppContext();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 animate-fade-in" style={{ backdropFilter: 'blur(10px)' }}>
        <div className="bg-[var(--bg-accent)] rounded-2xl p-8 text-center max-w-sm w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2 animate-pulse">{t('times_up')}</h2>
            <p className="text-lg text-[var(--text-secondary)] mb-6">&quot;{task.name}&quot;</p>
            <div className="flex flex-col space-y-3">
                <Button onClick={onStop} variant="primary">{t('stop_alarm')}</Button>
                <Button onClick={onSnooze} variant="secondary">{t('snooze_5_min')}</Button>
            </div>
        </div>
    </div>
  );
};

export default TaskCompletionModal;
