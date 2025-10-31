
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Onboarding from './components/Onboarding';
import MainLayout from './components/MainLayout';
import RingingModal from './components/RingingModal';
import { AppContextProvider } from './contexts/AppContext';
import { THEMES, LANGUAGES, translations } from './constants';
import { Alarm } from './types';
import { getAlarms, initDB } from './services/db';
import { playAlarmSound, stopAlarmSound } from './services/audio';

const App: React.FC = () => {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean>(() => {
    try {
      return localStorage.getItem('onboardingComplete') === 'true';
    } catch {
      return false;
    }
  });
  const [theme, setTheme] = useState<string>(() => {
    try {
      return localStorage.getItem('theme') || THEMES[0];
    } catch {
      return THEMES[0];
    }
  });
  const [language, setLanguage] = useState<string>(() => {
    try {
      return localStorage.getItem('language') || LANGUAGES[1].code; // Default to French
    } catch {
      return LANGUAGES[1].code;
    }
  });
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);

  useEffect(() => {
    initDB();
  }, []);
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.error("Could not save theme to localStorage", e);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('language', language);
    } catch (e) {
      console.error("Could not save language to localStorage", e);
    }
  }, [language]);

  const handleOnboardingComplete = () => {
    try {
      localStorage.setItem('onboardingComplete', 'true');
    } catch (e) {
      console.error("Could not save onboarding status to localStorage", e);
    }
    setIsOnboardingComplete(true);
  };

  const t = useCallback((key: string) => {
    return translations[key]?.[language] || key;
  }, [language]);

  const contextValue = useMemo(() => ({
    theme,
    setTheme,
    language,
    setLanguage,
    t
  }), [theme, language, t]);

  useEffect(() => {
    const checkAlarms = async () => {
      if (ringingAlarm) return;

      const alarms = await getAlarms();
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0]; // YYYY-MM-DD
      const currentDay = now.getDay();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      for (const alarm of alarms) {
        if (alarm.enabled && alarm.time === currentTime && alarm.days.includes(currentDay)) {
           // To avoid re-triggering, check if we already triggered this minute for today.
           const triggerKey = `alarm_triggered_${alarm.id}_${todayStr}`;
           const lastTriggered = localStorage.getItem(triggerKey);
           if (lastTriggered !== currentTime) {
              localStorage.setItem(triggerKey, currentTime);
              setRingingAlarm(alarm);
              playAlarmSound(alarm.sound);
              break;
           }
        }
      }
    };

    const intervalId = setInterval(checkAlarms, 1000); // Check every second
    return () => clearInterval(intervalId);
  }, [ringingAlarm]);

  const onAlarmSolved = () => {
    stopAlarmSound();
    setRingingAlarm(null);
  }

  if (!isOnboardingComplete) {
    return (
      <AppContextProvider value={contextValue}>
        <Onboarding onComplete={handleOnboardingComplete} />
      </AppContextProvider>
    );
  }

  return (
    <AppContextProvider value={contextValue}>
      <MainLayout />
      {ringingAlarm && <RingingModal alarm={ringingAlarm} onSolved={onAlarmSolved} />}
    </AppContextProvider>
  );
};

export default App;
