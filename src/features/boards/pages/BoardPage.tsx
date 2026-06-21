import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useBoardStore } from '@/features/boards/store/boardStore';
import { useTasks } from '@/features/tasks/hooks/useTasks';
import { KanbanBoard } from '@/features/tasks/components/KanbanBoard';
import { TaskFormModal } from '@/features/tasks/components/TaskFormModal';
import { ColumnSkeleton } from '@/shared/components/Skeleton';
import { ErrorState } from '@/shared/components/ErrorState';
import { useModal } from '@/shared/hooks/useModal';
import { ChevronLeftIcon } from '@/shared/components/icons';
import type { ColumnId } from '@/shared/constants';
import type { Task } from '@/features/tasks/types';

export default function BoardPage() {
  const { id } = useParams<{ id: string }>();
  const board = useBoardStore((state) => state.boards.find((b) => b.id === id));
  const boardsStatus = useBoardStore((state) => state.status);

  const {
    tasksByColumn,
    taskCount,
    status,
    error,
    isLoading,
    addTask,
    editTask,
    removeTask,
    moveTask,
    refetch,
  } = useTasks(id ?? '');

  const taskModal = useModal();
  const [activeTask, setActiveTask] = useState<Task | undefined>(undefined);
  const [defaultColumnId, setDefaultColumnId] = useState<ColumnId>('todo');

  // If boards have loaded and this id doesn't exist, redirect to 404.
  if (boardsStatus === 'success' && id && !board) {
    return <Navigate to="/not-found" replace />;
  }

  function handleAddTask(columnId: ColumnId) {
    setActiveTask(undefined);
    setDefaultColumnId(columnId);
    taskModal.open();
  }

  function handleTaskClick(task: Task) {
    setActiveTask(task);
    taskModal.open();
  }

  if (!id) return <Navigate to="/not-found" replace />;

  return (
    <div className="flex h-full flex-col px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center gap-3">
        <Link
          to="/"
          className="focus-ring inline-flex items-center gap-1 rounded-md p-1 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <ChevronLeftIcon width={16} height={16} />
          Boards
        </Link>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: board?.color ?? '#94a3b8' }}
        />
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {board?.name ?? 'Loading board…'}
        </h1>
        {!isLoading && (
          <span className="text-sm text-slate-400 dark:text-slate-500">
            {taskCount} task{taskCount === 1 ? '' : 's'}
          </span>
        )}
      </div>

      {error && status === 'error' ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : isLoading ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          <ColumnSkeleton />
          <ColumnSkeleton />
          <ColumnSkeleton />
          <ColumnSkeleton />
        </div>
      ) : (
        <KanbanBoard
          tasksByColumn={tasksByColumn}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
          onMoveTask={moveTask}
        />
      )}

      <TaskFormModal
        isOpen={taskModal.isOpen}
        onClose={taskModal.close}
        task={activeTask}
        defaultColumnId={defaultColumnId}
        onSubmit={async (input) => {
          if (activeTask) {
            await editTask(activeTask.id, input);
          } else {
            await addTask({ boardId: id, ...input });
          }
        }}
        onDelete={
          activeTask ? async () => await removeTask(activeTask.id) : undefined
        }
      />
    </div>
  );
}
