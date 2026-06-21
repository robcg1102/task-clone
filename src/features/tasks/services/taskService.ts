import type {
  CreateTaskInput,
  Task,
  UpdateTaskInput,
} from '@/features/tasks/types';
import { mockDb } from '@/mocks/mockDb';
import { generateId } from '@/shared/utils/generateId';
import { simulateNetworkDelay } from '@/shared/utils/mockNetwork';


export async function getTasks(boardId?: string): Promise<Task[]> {
  await simulateNetworkDelay();
  return mockDb.getTasks(boardId);
}

export async function getTaskById(id: string): Promise<Task> {
  await simulateNetworkDelay();
  const task = mockDb.getTaskById(id);
  if (!task) {
    throw new Error(`Task with id "${id}" was not found.`);
  }
  return task;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  await simulateNetworkDelay();

  const now = new Date().toISOString();
  const existingInColumn = mockDb
    .getTasks(input.boardId)
    .filter((task) => task.columnId === input.columnId);

  const task: Task = {
    id: generateId('task'),
    boardId: input.boardId,
    columnId: input.columnId,
    title: input.title.trim(),
    description: input.description?.trim() ?? '',
    priority: input.priority ?? 'medium',
    assignee: input.assignee ?? null,
    labels: input.labels ?? [],
    createdAt: now,
    updatedAt: now,
    order: existingInColumn.length,
  };

  return mockDb.insertTask(task);
}

export async function updateTask(
  id: string,
  patch: UpdateTaskInput,
): Promise<Task> {
  await simulateNetworkDelay();

  const updated = mockDb.updateTask(id, patch);
  if (!updated) {
    throw new Error(`Task with id "${id}" was not found.`);
  }
  return updated;
}

export async function deleteTask(id: string): Promise<void> {
  await simulateNetworkDelay();
  mockDb.deleteTask(id);
}
