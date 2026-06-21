export const COLUMN_IDS = ['todo', 'in-progress', 'review', 'done'] as const;

export type ColumnId = (typeof COLUMN_IDS)[number];

export const COLUMN_LABELS: Record<ColumnId, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  review: 'Review',
  done: 'Done',
};

export const PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;

export type Priority = (typeof PRIORITIES)[number];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export const PRIORITY_BADGE_CLASSES: Record<Priority, string> = {
  low: 'bg-slate-100 text-slate-700 dark:bg-slate-700/40 dark:text-slate-300',
  medium: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  high: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  urgent: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

export const LABEL_COLORS = [
  { id: 'green', className: 'bg-emerald-500' },
  { id: 'yellow', className: 'bg-amber-400' },
  { id: 'orange', className: 'bg-orange-500' },
  { id: 'red', className: 'bg-rose-500' },
  { id: 'purple', className: 'bg-violet-500' },
  { id: 'blue', className: 'bg-sky-500' },
] as const;

export type LabelColorId = (typeof LABEL_COLORS)[number]['id'];

export const THEME_STORAGE_KEY = 'trello-clone:theme';
export const BOARD_STORE_KEY = 'trello-clone:boards';
export const TASK_STORE_KEY = 'trello-clone:tasks';

export const MOCK_LATENCY_MS =
  import.meta.env.MODE === 'test'
    ? { min: 1, max: 5 }
    : ({ min: 500, max: 2000 } as const);
