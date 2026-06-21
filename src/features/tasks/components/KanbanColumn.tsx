import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type { ColumnId } from '@/shared/constants';
import { COLUMN_LABELS } from '@/shared/constants';
import type { Task } from '@/features/tasks/types';
import { TaskCard } from '@/features/tasks/components/TaskCard';
import { Badge } from '@/shared/components/Badge';
import { PlusIcon } from '@/shared/components/icons';
import { cn } from '@/shared/utils/cn';

export interface KanbanColumnProps {
  columnId: ColumnId;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (columnId: ColumnId) => void;
}

export function KanbanColumn({
  columnId,
  tasks,
  onTaskClick,
  onAddTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-xl bg-surface-muted dark:bg-surface-dark-muted/40">
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {COLUMN_LABELS[columnId]}
          </h3>
          <Badge>{tasks.length}</Badge>
        </div>
        <button
          type="button"
          onClick={() => onAddTask(columnId)}
          aria-label={`Add task to ${COLUMN_LABELS[columnId]}`}
          className="focus-ring rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 dark:hover:bg-surface-dark-muted dark:hover:text-slate-300"
        >
          <PlusIcon width={16} height={16} />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          'flex min-h-[120px] flex-1 flex-col gap-2 rounded-lg p-2 transition-colors',
          isOver && 'bg-brand-50 dark:bg-brand-500/10',
        )}
      >
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={() => onTaskClick(task)}
            />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <button
            type="button"
            onClick={() => onAddTask(columnId)}
            className="focus-ring flex min-h-[72px] flex-1 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 text-xs text-slate-400 hover:border-brand-400 hover:text-brand-500 dark:border-slate-700 dark:text-slate-600"
          >
            Drop tasks here or click to add
          </button>
        )}
      </div>
    </div>
  );
}
