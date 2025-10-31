
import React, { useState, useEffect } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useAppContext } from '../contexts/AppContext';
import { PlusIcon, EditIcon, TrashIcon } from './icons';
import { Alarm } from '../types';
import { getAlarms, addAlarm, updateAlarm, deleteAlarm } from '../services/db';
import { DAYS_OF_WEEK } from '../constants';
import AlarmSettingsModal from './AlarmSettingsModal';

const AlarmView: React.FC = () => {
  const time = useTimer();
  const { t } = useAppContext();
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);

  const fetchAlarms = async () => {
    const alarmsFromDB = await getAlarms();
    setAlarms(alarmsFromDB.sort((a, b) => a.time.localeCompare(b.time)));
  };
  
  useEffect(() => {
    fetchAlarms();
  }, []);

  const handleToggleAlarm = async (alarm: Alarm) => {
    const updatedAlarm = { ...alarm, enabled: !alarm.enabled };
    await updateAlarm(updatedAlarm);
    fetchAlarms();
  };
  
  const handleOpenSettings = (alarm: Alarm | null) => {
    setEditingAlarm(alarm);
    setIsSettingsOpen(true);
  };

  const handleCloseSettings = () => {
    setIsSettingsOpen(false);
    setEditingAlarm(null);
  };

  const handleSaveAlarm = async (alarmToSave: Omit<Alarm, 'id'> | Alarm) => {
    if ('id' in alarmToSave) {
      await updateAlarm(alarmToSave);
    } else {
      await addAlarm(alarmToSave);
    }
    fetchAlarms();
    handleCloseSettings();
  };
  
  const handleDeleteRequest = async (id: number) => {
    if (window.confirm(t('delete_confirmation'))) {
        await deleteAlarm(id);
        fetchAlarms();
        // If we deleted the alarm we were editing, close the settings modal
        if (editingAlarm?.id === id) {
          handleCloseSettings();
        }
    }
  };

  return (
    <div className="flex flex-col items-center">
      {isSettingsOpen && (
        <AlarmSettingsModal
          alarm={editingAlarm}
          onSave={handleSaveAlarm}
          onClose={handleCloseSettings}
          onDelete={handleDeleteRequest}
        />
      )}
      <div className="text-center mb-10">
        <h1 className="text-7xl md:text-8xl font-thin tracking-tighter">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </h1>
        <p className="text-lg text-[var(--text-secondary)]">
          {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="w-full max-w-md space-y-4">
        {alarms.map(alarm => (
          <div key={alarm.id} className="bg-[var(--bg-secondary)] p-4 rounded-xl flex justify-between items-center transition-opacity duration-300">
            <div className="flex-1 min-w-0">
                <p className="text-3xl font-light">{alarm.time}</p>
                <p className="text-sm text-[var(--text-secondary)] truncate">{alarm.name}</p>
                 <div className="flex space-x-1.5 mt-2">
                     {DAYS_OF_WEEK.map(day => (
                         <span key={day.id} className={`text-xs font-bold ${alarm.days.includes(day.id) ? 'text-[var(--text-primary)]' : 'text-gray-600'}`}>
                             {t(day.short).toUpperCase()}
                         </span>
                     ))}
                 </div>
            </div>
            
            <div className="flex items-center space-x-4 ml-4">
                <button onClick={() => handleOpenSettings(alarm)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 rounded-full hover:bg-white/10 transition-colors" aria-label={t('edit_alarm_title')}>
                    <EditIcon className="w-5 h-5"/>
                </button>
                <button onClick={() => handleDeleteRequest(alarm.id)} className="text-[var(--text-secondary)] hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-colors" aria-label={t('delete')}>
                    <TrashIcon className="w-5 h-5"/>
                </button>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={alarm.enabled} onChange={() => handleToggleAlarm(alarm)} className="sr-only peer" />
                    <div className="w-14 h-8 bg-[var(--bg-accent)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-600"></div>
                </label>
            </div>
          </div>
        ))}

        {alarms.length === 0 && (
          <p className="text-center text-[var(--text-secondary)] py-8">{t('no_alarms')}</p>
        )}
      </div>

      <button onClick={() => handleOpenSettings(null)} className="fixed bottom-24 mb-4 right-4 bg-[var(--bg-accent)] p-4 rounded-full shadow-lg hover:scale-110 transition-transform">
        <PlusIcon className="w-8 h-8 text-[var(--text-primary)]"/>
      </button>
    </div>
  );
};

export default AlarmView;