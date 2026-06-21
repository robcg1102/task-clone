import { create } from 'zustand';
import type { ColumnId } from '@/shared/constants';
import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from '@/features/tasks/types';
import * as taskService from '@/features/tasks/services/taskService';
import type { AsyncStatus } from '@/shared/types';

interface TaskState {
  tasks: Task[];
  status: AsyncStatus;
  error: string | null;

  fetchTasks: (boardId?: string) => Promise<void>;
  addTask: (input: CreateTaskInput) => Promise<Task>;
  editTask: (id: string, patch: UpdateTaskInput) => Promise<void>;
  removeTask: (id: string) => Promise<void>;

  moveTask: (params: {
    taskId: string;
    toColumnId: ColumnId;
    toIndex: number;
  }) => Promise<void>;

  tasksByBoard: (boardId: string) => Task[];
  tasksByColumn: (boardId: string, columnId: ColumnId) => Task[];
}

export const useTaskStore = create<TaskState>()((set, get) => ({
  tasks: [],
  status: 'idle',
  error: null,

  fetchTasks: async (boardId) => {
    set({ status: 'loading', error: null });
    try {
      const tasks = await taskService.getTasks(boardId);
      set((state) => {
        if (!boardId) return { tasks, status: 'success' };
        // Merge: replace tasks for this board, keep others untouched.
        const otherBoardsTasks = state.tasks.filter(
          (task) => task.boardId !== boardId,
        );
        return { tasks: [...otherBoardsTasks, ...tasks], status: 'success' };
      });
    } catch (err) {
      set({
        status: 'error',
        error: err instanceof Error ? err.message : 'Failed to load tasks.',
      });
    }
  },

  addTask: async (input) => {
    const task = await taskService.createTask(input);
    set({ tasks: [...get().tasks, task] });
    return task;
  },

  editTask: async (id, patch) => {
    const updated = await taskService.updateTask(id, patch);
    set({
      tasks: get().tasks.map((task) => (task.id === id ? updated : task)),
    });
  },

  removeTask: async (id) => {
    await taskService.deleteTask(id);
    set({ tasks: get().tasks.filter((task) => task.id !== id) });
  },

  moveTask: async ({ taskId, toColumnId, toIndex }) => {
    const { tasks } = get();
    const movingTask = tasks.find((task) => task.id === taskId);
    if (!movingTask) return;

    const fromColumnId = movingTask.columnId;
    const sameColumn = fromColumnId === toColumnId;

    const destColumnTasks = tasks
      .filter(
        (task) =>
          task.boardId === movingTask.boardId &&
          task.columnId === toColumnId &&
          task.id !== taskId,
      )
      .sort((a, b) => a.order - b.order);

    destColumnTasks.splice(toIndex, 0, { ...movingTask, columnId: toColumnId });

    const reindexedDest = new Map<string, number>();
    destColumnTasks.forEach((task, index) => {
      reindexedDest.set(task.id, index);
    });

    const reindexedSource = new Map<string, number>();
    if (!sameColumn) {
      const sourceColumnTasks = tasks
        .filter(
          (task) =>
            task.boardId === movingTask.boardId &&
            task.columnId === fromColumnId &&
            task.id !== taskId,
        )
        .sort((a, b) => a.order - b.order);

      sourceColumnTasks.forEach((task, index) => {
        reindexedSource.set(task.id, index);
      });
    }

    const nextTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          columnId: toColumnId,
          order: reindexedDest.get(taskId)!,
        };
      }
      if (reindexedDest.has(task.id)) {
        return { ...task, order: reindexedDest.get(task.id)! };
      }
      if (!sameColumn && reindexedSource.has(task.id)) {
        return { ...task, order: reindexedSource.get(task.id)! };
      }
      return task;
    });

    set({ tasks: nextTasks });

    try {
      await taskService.updateTask(taskId, {
        columnId: toColumnId,
        order: reindexedDest.get(taskId),
      });
    } catch (err) {
      set({
        error:
          err instanceof Error
            ? err.message
            : 'Failed to move task. Reverting.',
        tasks, 
      });
    }
  },

  tasksByBoard: (boardId) => {
    return get().tasks.filter((task) => task.boardId === boardId);
  },

  tasksByColumn: (boardId, columnId) => {
    return get()
      .tasks.filter(
        (task) => task.boardId === boardId && task.columnId === columnId,
      )
      .sort((a, b) => a.order - b.order);
  },
}));
