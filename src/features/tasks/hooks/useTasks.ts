import { useEffect, useMemo } from 'react';
import { useTaskStore } from '@/features/tasks/store/taskStore';
import { COLUMN_IDS, type ColumnId } from '@/shared/constants';
import type { Task } from '@/features/tasks/types';

export function useTasks(boardId: string) {
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const addTask = useTaskStore((state) => state.addTask);
  const editTask = useTaskStore((state) => state.editTask);
  const removeTask = useTaskStore((state) => state.removeTask);
  const moveTask = useTaskStore((state) => state.moveTask);
  const allTasks = useTaskStore((state) => state.tasks);

  useEffect(() => {
    fetchTasks(boardId);
  }, [boardId, fetchTasks]);

  const tasksByColumn = useMemo(() => {
    const grouped: Record<ColumnId, Task[]> = {
      todo: [],
      'in-progress': [],
      review: [],
      done: [],
    };

    allTasks
      .filter((task) => task.boardId === boardId)
      .forEach((task) => {
        grouped[task.columnId].push(task);
      });

    COLUMN_IDS.forEach((columnId) => {
      grouped[columnId].sort((a, b) => a.order - b.order);
    });

    return grouped;
  }, [allTasks, boardId]);

  const taskCount = useMemo(
    () => allTasks.filter((task) => task.boardId === boardId).length,
    [allTasks, boardId],
  );

  return {
    tasksByColumn,
    taskCount,
    status,
    error,
    isLoading: status === 'loading',
    addTask,
    editTask,
    removeTask,
    moveTask,
    refetch: () => fetchTasks(boardId),
  };
}
