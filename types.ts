// Fix: Replaced incorrect component code with proper type definitions.
export interface Alarm {
  id: number;
  name: string;
  time: string;
  days: number[];
  sound: string;
  difficulty: number;
  enabled: boolean;
  numEquations: number;
  vibration: boolean;
}

export interface Task {
  id: number;
  name: string;
  date: string;
  startTime: string;
  duration: number; // in minutes
  completed: boolean;
  sound: string;
  isEditing?: boolean;
  snoozedUntil?: string; // ISO string
}

export interface Stats {
  successRate: number;
  avgSolveTime: number; // in seconds
  totalSuccessfulWakeups: number;
  disciplineStreak: number; // in days
  lastWakeupDate: string; // YYY-MM-DD
}

export interface Translation {
  [key: string]: {
    [languageCode: string]: string;
  };
}

export enum View {
  Alarm,
  Planner,
  Stats,
}
