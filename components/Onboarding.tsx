
import React, { useState } from 'react';
import { AlarmIcon, PlannerIcon, StatsIcon } from './icons';
import { useAppContext } from '../contexts/AppContext';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const { t } = useAppContext();

  const onboardingSteps = [
    {
      icon: <AlarmIcon className="w-24 h-24 text-[var(--text-secondary)]" />,
      title: t('onboarding_title_1'),
      description: t('onboarding_desc_1'),
    },
    {
      icon: <StatsIcon className="w-24 h-24 text-[var(--text-secondary)] rotate-90" />,
      title: t('onboarding_title_2'),
      description: t('onboarding_desc_2'),
    },
    {
      icon: <PlannerIcon className="w-24 h-24 text-[var(--text-secondary)]" />,
      title: t('onboarding_title_3'),
      description: t('onboarding_desc_3'),
    },
  ];

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] text-[var(--text-primary)] p-4 text-center overflow-hidden">
      <div className="absolute top-4 right-4">
        <button onClick={onComplete} className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
          {t('skip')}
        </button>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center">
        {onboardingSteps.map((s, index) => (
          <div
            key={index}
            className={`transition-all duration-700 ease-in-out flex flex-col items-center justify-center absolute ${
              step === index ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-5'
            }`}
          >
            <div className="mb-8">{s.icon}</div>
            <h1 className="text-3xl font-bold mb-4">{s.title}</h1>
            <p className="text-lg max-w-sm text-[var(--text-secondary)]">{s.description}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center w-full max-w-sm">
        <div className="flex space-x-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                step === index ? 'bg-[var(--accent-glow)] shadow-[0_0_8px_var(--accent-glow)]' : 'bg-[var(--bg-accent)]'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full bg-[var(--bg-accent)] py-4 px-8 rounded-full text-lg font-bold hover:bg-opacity-80 transition-all duration-300 shadow-lg"
        >
          {step < onboardingSteps.length - 1 ? t('next') : t('get_started')}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
