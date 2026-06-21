import { beforeEach, describe, expect, it } from 'vitest';
import { useTaskStore } from '@/features/tasks/store/taskStore';

const BOARD_ID = 'board_test';

function resetStore() {
  useTaskStore.setState({ tasks: [], status: 'idle', error: null });
}

describe('taskStore', () => {
  beforeEach(() => {
    resetStore();
  });

  it('creates a task and adds it to the store', async () => {
    const task = await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'todo',
      title: 'Write unit tests',
    });

    const { tasks } = useTaskStore.getState();
    expect(tasks).toHaveLength(1);
    expect(tasks[0]?.id).toBe(task.id);
    expect(tasks[0]?.title).toBe('Write unit tests');
    expect(tasks[0]?.columnId).toBe('todo');
  });

  it('deletes a task from the store', async () => {
    const task = await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'todo',
      title: 'Temporary task',
    });

    expect(useTaskStore.getState().tasks).toHaveLength(1);

    await useTaskStore.getState().removeTask(task.id);

    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });

  it('moves a task between columns and updates its columnId', async () => {
    const task = await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'todo',
      title: 'Move me',
    });

    await useTaskStore.getState().moveTask({
      taskId: task.id,
      toColumnId: 'in-progress',
      toIndex: 0,
    });

    const moved = useTaskStore.getState().tasks.find((t) => t.id === task.id);

    expect(moved?.columnId).toBe('in-progress');
  });

  it('reorders tasks within the same column', async () => {
    const taskA = await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'todo',
      title: 'Task A',
    });
    const taskB = await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'todo',
      title: 'Task B',
    });

    await useTaskStore.getState().moveTask({
      taskId: taskB.id,
      toColumnId: 'todo',
      toIndex: 0,
    });

    const ordered = useTaskStore.getState().tasksByColumn(BOARD_ID, 'todo');

    expect(ordered.map((t) => t.id)).toEqual([taskB.id, taskA.id]);
  });

  it('tasksByColumn returns tasks sorted by order for the given board only', async () => {
    await useTaskStore.getState().addTask({
      boardId: BOARD_ID,
      columnId: 'done',
      title: 'In scope',
    });
    await useTaskStore.getState().addTask({
      boardId: 'other_board',
      columnId: 'done',
      title: 'Out of scope',
    });

    const doneTasks = useTaskStore.getState().tasksByColumn(BOARD_ID, 'done');
    expect(doneTasks).toHaveLength(1);
    expect(doneTasks[0]?.title).toBe('In scope');
  });
});
