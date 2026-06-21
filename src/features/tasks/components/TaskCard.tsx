import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task } from '@/features/tasks/types';
import { Card } from '@/shared/components/Card';
import { PriorityBadge } from '@/features/tasks/components/PriorityBadge';
import { GripIcon, UserIcon } from '@/shared/components/icons';
import { formatRelativeShort } from '@/shared/utils/date';
import { cn } from '@/shared/utils/cn';

export interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      interactive
      onClick={onClick}
      className={cn(
        'group p-3 select-none',
        isDragging && 'opacity-40 ring-2 ring-brand-400',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {task.labels.map((label) => (
            <span
              key={label.id}
              className={cn(
                'h-2 w-6 rounded-full',
                LABEL_COLOR_CLASS[label.color],
              )}
              title={label.name}
            />
          ))}
        </div>
        <button
          type="button"
          {...attributes}
          {...listeners}
          onClick={(event) => event.stopPropagation()}
          aria-label="Drag task"
          className="focus-ring -m-1 rounded p-1 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400 cursor-grab active:cursor-grabbing"
        >
          <GripIcon />
        </button>
      </div>

      <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-100">
        {task.title}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <PriorityBadge priority={task.priority} />
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
          {task.assignee && (
            <span className="flex items-center gap-1" title={task.assignee}>
              <UserIcon width={12} height={12} />
              {task.assignee.split(' ')[0]}
            </span>
          )}
          <span>{formatRelativeShort(task.updatedAt)}</span>
        </div>
      </div>
    </Card>
  );
}

const LABEL_COLOR_CLASS: Record<string, string> = {
  green: 'bg-emerald-500',
  yellow: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
  purple: 'bg-violet-500',
  blue: 'bg-sky-500',
};
