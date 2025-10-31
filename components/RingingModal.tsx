
import React, { useState, useEffect, useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Alarm, Stats } from '../types';
import { getStats, updateStats } from '../services/db';

interface RingingModalProps {
  alarm: Alarm;
  onSolved: () => void;
}

const generateEquation = (difficulty: number): { question: string; answer: number } => {
  const maxNum = difficulty * 10;
  const num1 = Math.floor(Math.random() * maxNum) + 1;
  const num2 = Math.floor(Math.random() * maxNum) + 1;
  
  if (difficulty <= 1) { // Simple addition
    return { question: `${num1} + ${num2}`, answer: num1 + num2 };
  } else if (difficulty === 2) { // Addition and subtraction
    if (Math.random() > 0.5) {
      return { question: `${num1} + ${num2}`, answer: num1 + num2 };
    } else {
      const [large, small] = [Math.max(num1, num2), Math.min(num1, num2)];
      return { question: `${large} - ${small}`, answer: large - small };
    }
  } else { // Addition, subtraction, multiplication
    const op = Math.floor(Math.random() * 3);
    if (op === 0) return { question: `${num1} + ${num2}`, answer: num1 + num2 };
    if (op === 1) {
      const [large, small] = [Math.max(num1, num2), Math.min(num1, num2)];
      return { question: `${large} - ${small}`, answer: large - small };
    }
    const smallNum1 = Math.floor(Math.random() * (difficulty === 3 ? 10 : 15)) + 2;
    const smallNum2 = Math.floor(Math.random() * (difficulty === 3 ? 10 : 15)) + 2;
    return { question: `${smallNum1} × ${smallNum2}`, answer: smallNum1 * smallNum2 };
  }
};

const RingingModal: React.FC<RingingModalProps> = ({ alarm, onSolved }) => {
  const { t } = useAppContext();
  const numEquations = useMemo(() => alarm.numEquations || 3, [alarm.numEquations]);
  const [equations, setEquations] = useState<{ question: string; answer: number }[]>([]);
  const [currentEquationIndex, setCurrentEquationIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [startTime] = useState(Date.now());

  useEffect(() => {
    setEquations(Array.from({ length: numEquations }, () => generateEquation(alarm.difficulty)));
  }, [alarm.difficulty, numEquations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(answer, 10) === equations[currentEquationIndex].answer) {
      setFeedback(t('correct'));
      setTimeout(async () => {
        setFeedback('');
        setAnswer('');
        if (currentEquationIndex < numEquations - 1) {
          setCurrentEquationIndex(currentEquationIndex + 1);
        } else {
          // All solved
          const solveTime = (Date.now() - startTime) / 1000;
          const currentStats = await getStats();
          if(currentStats) {
            const newTotal = currentStats.totalSuccessfulWakeups + 1;
            const newAvg = ((currentStats.avgSolveTime * currentStats.totalSuccessfulWakeups) + solveTime) / newTotal;
            
            // New streak logic
            const today = new Date();
            const todayStr = today.toISOString().split('T')[0];
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];
            
            const lastWakeupDate = currentStats.lastWakeupDate || '';
            let newStreak = currentStats.disciplineStreak;

            if (lastWakeupDate === yesterdayStr) {
              newStreak += 1; // It's a consecutive day
            } else if (lastWakeupDate !== todayStr) {
              newStreak = 1; // Streak was broken, or it's the first one
            }
            // If lastWakeupDate is todayStr, streak doesn't change for subsequent solves on the same day.

            const updatedStats: Stats = {
              ...currentStats,
              totalSuccessfulWakeups: newTotal,
              avgSolveTime: Math.round(newAvg),
              disciplineStreak: newStreak,
              lastWakeupDate: todayStr,
            };
            await updateStats(updatedStats);
          }
          onSolved();
        }
      }, 500);
    } else {
      setFeedback(t('incorrect'));
      setTimeout(() => setFeedback(''), 1000);
    }
  };

  if (equations.length === 0) return null;

  const progress = ((currentEquationIndex + 1) / numEquations) * 100;

  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)] bg-opacity-95 z-50 flex flex-col items-center justify-center p-4 text-[var(--text-primary)] animate-fade-in">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-2 animate-pulse">{t('wake_up')}</h1>
        <p className="text-lg text-[var(--text-secondary)] mb-8">{t('solve_to_stop')}</p>
        
        <div className="bg-[var(--bg-secondary)] p-8 rounded-2xl shadow-2xl w-full max-w-sm">
            <div className="mb-4">
                <div className="w-full bg-[var(--bg-accent)] rounded-full h-2.5">
                    <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-sm text-right mt-1 text-[var(--text-secondary)]">{`${currentEquationIndex + 1} / ${numEquations}`}</p>
            </div>
            
            <p className="text-6xl font-thin text-center mb-6">{equations[currentEquationIndex].question} = ?</p>
            
            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    value={answer}
                    onChange={e => setAnswer(e.target.value)}
                    className="w-full text-center text-4xl bg-transparent border-b-2 border-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:ring-0 outline-none p-2 mb-6"
                    autoFocus
                />
                <button type="submit" className="w-full bg-[var(--bg-accent)] py-4 rounded-full text-lg font-bold hover:bg-opacity-80 transition-all duration-300 shadow-lg">
                    {t('submit')}
                </button>
            </form>

            <p className={`mt-4 text-center h-6 transition-opacity ${feedback ? 'opacity-100' : 'opacity-0'}`}>{feedback}</p>
        </div>
      </div>
    </div>
  );
};

export default RingingModal;