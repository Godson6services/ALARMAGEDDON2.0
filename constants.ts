import { Translation } from './types';

export const THEMES: string[] = ['Noir & Argenté', 'Midnight Graphite', 'Onyx Gradient'];

export const LANGUAGES: { code: string; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
];

export const SOUNDS: string[] = [
  'Wake Pulse',
  'Steel Rise',
  'Echo Blade',
  'Neural Dawn',
  'Power Rise',
];

export const DAYS_OF_WEEK: { id: number; short: string; long: string }[] = [
  { id: 1, short: 'mon', long: 'monday' },
  { id: 2, short: 'tue', long: 'tuesday' },
  { id: 3, short: 'wed', long: 'wednesday' },
  { id: 4, short: 'thu', long: 'thursday' },
  { id: 5, short: 'fri', long: 'friday' },
  { id: 6, short: 'sat', long: 'saturday' },
  { id: 0, short: 'sun', long: 'sunday' },
];

export const DIFFICULTY_LEVELS: { value: number; label: string }[] = [
  { value: 1, label: 'easy' },
  { value: 2, label: 'medium' },
  { value: 3, label: 'hard' },
  { value: 4, label: 'insane' },
];

export const RANKS = {
    rookie: 'Rookie',
    disciplined: 'Disciplined',
    unstoppable: 'Unstoppable'
};

export const translations: Translation = {
  // Onboarding
  onboarding_title_1: { en: 'Unstoppable Alarms', fr: 'Alarmes Inarrêtables' },
  onboarding_desc_1: { en: 'Solve challenging math problems to prove you are truly awake.', fr: 'Résolvez des problèmes mathématiques pour prouver que vous êtes bien réveillé.' },
  onboarding_title_2: { en: 'Track Your Discipline', fr: 'Suivez Votre Discipline' },
  onboarding_desc_2: { en: 'Monitor your success rate, solve times, and build your wake-up streak.', fr: 'Surveillez votre taux de réussite, vos temps de résolution et construisez votre série de réveils.' },
  onboarding_title_3: { en: 'Plan Your Victory', fr: 'Planifiez Votre Victoire' },
  onboarding_desc_3: { en: 'Use the integrated planner to structure your day for maximum productivity.', fr: 'Utilisez le planificateur intégré pour structurer votre journée pour une productivité maximale.' },
  skip: { en: 'Skip', fr: 'Passer' },
  next: { en: 'Next', fr: 'Suivant' },
  get_started: { en: 'Get Started', fr: 'Commencer' },

  // Navigation
  alarms: { en: 'Alarms', fr: 'Alarmes' },
  planner: { en: 'Planner', fr: 'Planificateur' },
  stats: { en: 'Stats', fr: 'Statistiques' },

  // General
  delete_confirmation: { en: 'Are you sure you want to delete this alarm?', fr: 'Êtes-vous sûr de vouloir supprimer cette alarme ?' },
  delete: { en: 'Delete', fr: 'Supprimer' },
  save: { en: 'Save', fr: 'Enregistrer' },
  cancel: { en: 'Cancel', fr: 'Annuler' },
  submit: { en: 'Submit', fr: 'Soumettre' },

  // Alarm View
  no_alarms: { en: 'No alarms set. Add one to start your journey.', fr: 'Aucune alarme définie. Ajoutez-en une pour commencer votre parcours.' },
  edit_alarm_title: { en: 'Edit Alarm', fr: 'Modifier l\'Alarme' },
  
  // Ringing Modal
  wake_up: { en: 'WAKE UP!', fr: 'RÉVEILLEZ-VOUS !' },
  solve_to_stop: { en: 'Solve the equations to stop the alarm.', fr: 'Résolvez les équations pour arrêter l\'alarme.' },
  correct: { en: 'Correct!', fr: 'Correct !' },
  incorrect: { en: 'Incorrect, try again.', fr: 'Incorrect, réessayez.' },
  
  // Stats View
  rank: { en: 'Rank', fr: 'Rang' },
  success_rate: { en: 'Success Rate', fr: 'Taux de Réussite' },
  avg_solve_time: { en: 'Avg. Solve Time', fr: 'Temps de Résolution Moyen' },
  total_wakeups: { en: 'Total Wake-ups', fr: 'Réveils Totaux' },
  discipline_streak: { en: 'Discipline Streak', fr: 'Série de Discipline' },
  
  // Planner View
  today: { en: 'Today', fr: 'Aujourd\'hui' },
  add_task: { en: 'Add Task', fr: 'Ajouter une Tâche' },
  edit_task: { en: 'Edit Task', fr: 'Modifier la Tâche' },
  no_tasks: { en: 'No tasks for today. Time to plan!', fr: 'Aucune tâche pour aujourd\'hui. Il est temps de planifier !' },
  task_name: { en: 'Task Name', fr: 'Nom de la Tâche' },
  start_time: { en: 'Start Time', fr: 'Heure de Début' },
  duration: { en: 'Duration (min)', fr: 'Durée (min)' },
  task_name_empty_warning: { en: 'Task name cannot be empty.', fr: 'Le nom de la tâche ne peut pas être vide.' },
  duration_invalid_warning: { en: 'Duration must be between 1 and 480 minutes.', fr: 'La durée doit être comprise entre 1 et 480 minutes.' },
  progress: { en: 'Progress', fr: 'Progression' },
  clear_all_tasks: { en: 'Clear All Tasks', fr: 'Effacer Toutes les Tâches' },
  delete_completed_tasks: { en: 'Delete Completed Tasks', fr: 'Supprimer les Tâches Terminées' },
  delete_completed_tasks_confirmation: { en: 'Do you want to delete all completed tasks?', fr: 'Voulez-vous supprimer toutes les tâches terminées ?' },
  'Are you sure you want to delete this task?': { en: 'Are you sure you want to delete this task?', fr: 'Êtes-vous sûr de vouloir supprimer cette tâche ?' },


  // Task Completion Modal
  times_up: { en: "Time's Up!", fr: "C'est l'heure !" },
  stop_alarm: { en: 'Stop Alarm', fr: "Arrêter l'Alarme" },
  snooze_5_min: { en: 'Snooze (5 min)', fr: 'Répéter (5 min)' },
  
  // Alarm Settings Modal
  add_alarm: { en: 'Add Alarm', fr: 'Ajouter une Alarme' },
  alarm_name: { en: 'Alarm Name', fr: 'Nom de l\'Alarme' },
  alarm_time: { en: 'Time', fr: 'Heure' },
  repeat: { en: 'Repeat', fr: 'Répéter' },
  difficulty: { en: 'Difficulty', fr: 'Difficulté' },
  easy: { en: 'Easy', fr: 'Facile' },
  medium: { en: 'Medium', fr: 'Moyen' },
  hard: { en: 'Hard', fr: 'Difficile' },
  insane: { en: 'Insane', fr: 'Démentiel' },
  num_equations: { en: '# of Equations', fr: 'Nb d\'Équations' },
  sound: { en: 'Sound', fr: 'Son' },
  import_sound: { en: 'Import', fr: 'Importer' },
  custom: { en: 'Custom', fr: 'Personnalisé' },
  test_sound: { en: 'Test', fr: 'Tester' },
  stop_test: { en: 'Stop', fr: 'Arrêter' },
  vibration: { en: 'Vibration', fr: 'Vibration' },
  
  // Days
  mon: { en: 'Mon', fr: 'Lun' },
  tue: { en: 'Tue', fr: 'Mar' },
  wed: { en: 'Wed', fr: 'Mer' },
  thu: { en: 'Thu', fr: 'Jeu' },
  fri: { en: 'Fri', fr: 'Ven' },
  sat: { en: 'Sat', fr: 'Sam' },
  sun: { en: 'Sun', fr: 'Dim' },
};