
import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Alarm } from '../types';
import { SOUNDS, DAYS_OF_WEEK, DIFFICULTY_LEVELS } from '../constants';
import { playAlarmSound, stopAlarmSound } from '../services/audio';
import Button from './shared/Button';
import { CloseIcon } from './icons';

interface AlarmSettingsModalProps {
  alarm: Alarm | null;
  onSave: (alarm: Omit<Alarm, 'id'> | Alarm) => void;
  onClose: () => void;
  onDelete: (id: number) => void;
}

const AlarmSettingsModal: React.FC<AlarmSettingsModalProps> = ({ alarm, onSave, onClose, onDelete }) => {
  const { t } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(alarm?.name || 'Alarm');
  const [time, setTime] = useState(alarm?.time || '07:00');
  const [days, setDays] = useState(alarm?.days || [1, 2, 3, 4, 5]);
  const [difficulty, setDifficulty] = useState(alarm?.difficulty || 2);
  const [numEquations, setNumEquations] = useState(alarm?.numEquations || 3);
  const [sound, setSound] = useState(alarm?.sound || SOUNDS[0]);
  const [vibration, setVibration] = useState(alarm?.vibration ?? true);
  const [isTestingSound, setIsTestingSound] = useState(false);

  const handleDayClick = (dayId: number) => {
    setDays(prev => prev.includes(dayId) ? prev.filter(d => d !== dayId) : [...prev, dayId]);
  };

  const handleSave = () => {
    const alarmData = {
      name,
      time,
      days,
      difficulty,
      numEquations,
      sound,
      vibration,
      enabled: alarm?.enabled ?? true,
    };

    if (alarm?.id) {
      onSave({ ...alarmData, id: alarm.id });
    } else {
      onSave(alarmData);
    }
  };
  
  const handleDelete = () => {
    if (alarm) {
        onDelete(alarm.id);
    }
  };

  const handleSoundTest = () => {
    if (isTestingSound) {
        stopAlarmSound();
        setIsTestingSound(false);
    } else {
        playAlarmSound(sound, { loop: false, vibrate: vibration });
        setIsTestingSound(true);
        // Stop test automatically after a few seconds if not stopped manually
        setTimeout(() => {
            if (isTestingSound) {
               stopAlarmSound();
               setIsTestingSound(false);
            }
        }, 4000);
    }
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

  useEffect(() => {
    // Stop sound test if the modal is closed
    return () => {
        stopAlarmSound();
    };
  }, []);

  const isCustomSound = !SOUNDS.includes(sound);

  return (
    <div className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in">
        <div className="bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] rounded-2xl w-full max-w-md shadow-2xl border border-white/10 flex flex-col max-h-[90vh]">
            <header className="p-4 flex justify-between items-center border-b border-white/10">
                <h2 className="text-xl font-bold">{alarm ? t('edit_alarm_title') : t('add_alarm')}</h2>
                <button onClick={onClose}><CloseIcon className="w-8 h-8 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"/></button>
            </header>

            <main className="p-6 space-y-6 overflow-y-auto">
                 <div>
                    <label className="text-sm font-medium text-[var(--text-secondary)]">{t('alarm_name')}</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]"/>
                </div>
                
                <div>
                    <label className="text-sm font-medium text-[var(--text-secondary)]">{t('alarm_time')}</label>
                    <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)] text-center text-2xl"/>
                </div>

                <div>
                    <label className="text-sm font-medium text-[var(--text-secondary)]">{t('repeat')}</label>
                    <div className="grid grid-cols-7 gap-2 mt-2">
                        {DAYS_OF_WEEK.map(day => (
                            <button key={day.id} onClick={() => handleDayClick(day.id)} className={`p-2 rounded-lg font-bold transition-colors ${days.includes(day.id) ? 'bg-[var(--accent-glow)] text-[var(--bg-primary)] shadow-[0_0_8px_var(--accent-glow)]' : 'bg-[var(--bg-accent)] hover:bg-opacity-80'}`}>
                                {t(day.short).toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-[var(--text-secondary)]">{t('difficulty')}</label>
                        <select value={difficulty} onChange={e => setDifficulty(Number(e.target.value))} className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]">
                            {DIFFICULTY_LEVELS.map(level => <option key={level.value} value={level.value}>{t(level.label)}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-[var(--text-secondary)]">{t('num_equations')}</label>
                        <input type="number" min="1" max="10" value={numEquations} onChange={e => setNumEquations(Number(e.target.value))} className="w-full mt-1 p-3 bg-[var(--bg-accent)] rounded-lg border-none focus:ring-2 focus:ring-[var(--accent-glow)]"/>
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
                        <Button variant="secondary" onClick={handleSoundTest} className="!py-3 !px-4">{isTestingSound ? t('stop_test') : t('test_sound')}</Button>
                    </div>
                </div>

                <div>
                    <label className="flex justify-between items-center cursor-pointer">
                        <span className="text-sm font-medium text-[var(--text-secondary)]">{t('vibration')}</span>
                        <div className="relative">
                            <input type="checkbox" checked={vibration} onChange={() => setVibration(!vibration)} className="sr-only peer" />
                            <div className="w-14 h-8 bg-[var(--bg-accent)] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-600"></div>
                        </div>
                    </label>
                </div>
            </main>

            <footer className="p-4 flex justify-between items-center border-t border-white/10">
                <div>
                 {alarm && <Button onClick={handleDelete} variant="secondary" className="!text-red-500 hover:!bg-red-500/20">{t('delete')}</Button>}
                </div>
                <div className="flex space-x-3">
                    <Button onClick={onClose} variant="secondary">{t('cancel')}</Button>
                    <Button onClick={handleSave} variant="primary">{t('save')}</Button>
                </div>
            </footer>
        </div>
    </div>
  );
};

export default AlarmSettingsModal;