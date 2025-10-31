import React from 'react';

const SVGIcon: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className || 'w-6 h-6'}
  >
    {children}
  </svg>
);

export const AlarmIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SVGIcon className={className}>
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
  </SVGIcon>
);

export const PlannerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SVGIcon className={className}>
    <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z" clipRule="evenodd" />
  </SVGIcon>
);

export const StatsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SVGIcon className={className}>
    <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 0 1 8.25-8.25.75.75 0 0 1 .75.75v6.75H18a.75.75 0 0 1 .75.75 8.25 8.25 0 0 1-16.5 0Z" clipRule="evenodd" />
    <path fillRule="evenodd" d="M12.75 3a.75.75 0 0 1 .75-.75 8.25 8.25 0 0 1 8.25 8.25.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V3Z" clipRule="evenodd" />
  </SVGIcon>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <SVGIcon className={className}>
     <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z" clipRule="evenodd" />
  </SVGIcon>
);

export const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
    <SVGIcon className={className}>
        <path d="M11.47 5.73a.75.75 0 0 1 1.06 1.06l-6.75 6.75a.75.75 0 0 1-.53.22H3.75a.75.75 0 0 1-.75-.75V11.5a.75.75 0 0 1 .22-.53l6.75-6.75Z" />
        <path d="M18.25 2.75a2.121 2.121 0 0 1 3 3L16.5 10.5l-4-4 5.75-5.75Z" />
    </SVGIcon>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <SVGIcon className={className}>
        <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1-3.878.512.75.75 0 1 1-.256-1.478l3.585-.616a.75.75 0 0 1 .808.808Zm-5.624 0c5.14.09 9.252 2.023 11.212 5.143a.75.75 0 0 1-.644 1.282A41.34 41.34 0 0 0 10.5 8.316a.75.75 0 0 1-.644-1.282C11.602 4.237 12.383 4.167 13.05 4.148ZM6.25 6.25a.75.75 0 0 0-1.5 0v11.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 0-1.5h-8v-10Z" clipRule="evenodd" />
        <path d="M18 10.5a.75.75 0 0 0-.75.75v6a.75.75 0 0 0 1.5 0v-6a.75.75 0 0 0-.75-.75Z" />
    </SVGIcon>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <SVGIcon className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 0 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
    </SVGIcon>
);