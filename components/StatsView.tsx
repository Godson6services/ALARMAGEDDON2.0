
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Stats } from '../types';
import { getStats } from '../services/db';
import CircularProgress from './shared/CircularProgress';
import { RANKS } from '../constants';

const StatCard: React.FC<{ title: string; value: string | number; children?: React.ReactNode }> = ({ title, value, children }) => (
    <div className="bg-[var(--bg-secondary)] rounded-2xl p-6 flex flex-col items-center justify-center text-center">
        {children || <p className="text-4xl font-bold text-[var(--text-primary)] mb-2">{value}</p>}
        <h3 className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">{title}</h3>
    </div>
);

const StatsView: React.FC = () => {
  const { t } = useAppContext();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      const statsData = await getStats();
      if (statsData) {
        setStats(statsData);
      }
    };
    fetchStats();
  }, []);

  const getRank = () => {
    if (!stats) return RANKS.rookie;
    if (stats.totalSuccessfulWakeups > 50 && stats.disciplineStreak > 14) return RANKS.unstoppable;
    if (stats.totalSuccessfulWakeups > 10 && stats.disciplineStreak > 3) return RANKS.disciplined;
    return RANKS.rookie;
  }

  if (!stats) {
    return <div className="text-center text-[var(--text-secondary)]">Loading stats...</div>;
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-8">{t('stats')}</h2>
      
      <div className="w-full max-w-md grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <StatCard title={t('rank')} value={getRank()}>
                <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-500 mb-2">
                    {getRank()}
                </p>
            </StatCard>
          </div>
          
          <StatCard title={t('success_rate')}>
             <CircularProgress percentage={stats.successRate} size={80} strokeWidth={8} showPercentage={true} />
          </StatCard>

          <StatCard title={t('avg_solve_time')} value={`${stats.avgSolveTime}s`} />
          
          <StatCard title={t('total_wakeups')} value={stats.totalSuccessfulWakeups} />

          <StatCard title={t('discipline_streak')} value={`${stats.disciplineStreak} days`} />
      </div>
    </div>
  );
};

export default StatsView;
