
import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { THEMES, LANGUAGES } from '../constants';
import { View } from '../types';
import { AlarmIcon, PlannerIcon, StatsIcon } from './icons';
import AlarmView from './AlarmView';
import PlannerView from './PlannerView';
import StatsView from './StatsView';

const Header: React.FC = () => {
    const { theme, setTheme, language, setLanguage, t } = useAppContext();

    return (
        <header className="fixed top-0 left-0 right-0 bg-[var(--bg-primary)] bg-opacity-80 backdrop-blur-sm z-10 p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-[var(--text-primary)] tracking-wider">ALARMAGEDDON</h1>
            <div className="flex items-center space-x-4">
                <select value={theme} onChange={e => setTheme(e.target.value)} className="bg-transparent text-[var(--text-secondary)] border-none focus:ring-0">
                    {THEMES.map(t => <option key={t} value={t} className="bg-[var(--bg-secondary)]">{t}</option>)}
                </select>
                <select value={language} onChange={e => setLanguage(e.target.value)} className="bg-transparent text-[var(--text-secondary)] border-none focus:ring-0">
                    {LANGUAGES.map(l => <option key={l.code} value={l.code} className="bg-[var(--bg-secondary)]">{l.name}</option>)}
                </select>
            </div>
        </header>
    );
}

const BottomNav: React.FC<{ activeView: View; setActiveView: (view: View) => void }> = ({ activeView, setActiveView }) => {
    const { t } = useAppContext();
    const navItems = [
        { view: View.Alarm, icon: AlarmIcon, label: t('alarms') },
        { view: View.Planner, icon: PlannerIcon, label: t('planner') },
        { view: View.Stats, icon: StatsIcon, label: t('stats') },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-[var(--bg-primary)] bg-opacity-80 backdrop-blur-sm p-2">
            <div className="flex justify-around max-w-md mx-auto">
                {navItems.map(item => (
                    <button
                        key={item.view}
                        onClick={() => setActiveView(item.view)}
                        className={`flex flex-col items-center w-24 p-2 rounded-lg transition-all duration-300 ${activeView === item.view ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                    >
                        <item.icon className="w-7 h-7 mb-1" />
                        <span className={`text-xs font-medium ${activeView === item.view ? 'opacity-100' : 'opacity-70'}`}>{item.label}</span>
                         {activeView === item.view && <div className="mt-1 w-8 h-1 bg-[var(--accent-glow)] rounded-full shadow-[0_0_8px_var(--accent-glow)]"></div>}
                    </button>
                ))}
            </div>
        </nav>
    );
}


const MainLayout: React.FC = () => {
    const [activeView, setActiveView] = useState<View>(View.Alarm);

    const renderView = () => {
        switch (activeView) {
            case View.Alarm:
                return <AlarmView />;
            case View.Planner:
                return <PlannerView />;
            case View.Stats:
                return <StatsView />;
            default:
                return <AlarmView />;
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] text-[var(--text-primary)]">
            <Header />
            <main className="pt-20 pb-24 px-4">
                {renderView()}
            </main>
            <BottomNav activeView={activeView} setActiveView={setActiveView} />
        </div>
    );
};

export default MainLayout;
