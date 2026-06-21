import type {
  Board,
  CreateBoardInput,
  UpdateBoardInput,
} from '@/features/boards/types';
import { mockDb } from '@/mocks/mockDb';
import { generateId } from '@/shared/utils/generateId';
import { simulateNetworkDelay } from '@/shared/utils/mockNetwork';

export async function getBoards(): Promise<Board[]> {
  await simulateNetworkDelay();
  return mockDb.getBoards();
}

export async function getBoardById(id: string): Promise<Board> {
  await simulateNetworkDelay();
  const board = mockDb.getBoardById(id);
  if (!board) {
    throw new Error(`Board with id "${id}" was not found.`);
  }
  return board;
}

export async function createBoard(input: CreateBoardInput): Promise<Board> {
  await simulateNetworkDelay();

  const now = new Date().toISOString();
  const board: Board = {
    id: generateId('board'),
    name: input.name.trim(),
    description: input.description?.trim() ?? '',
    color: input.color ?? '#4F46E5',
    createdAt: now,
    updatedAt: now,
  };

  return mockDb.insertBoard(board);
}

export async function updateBoard(
  id: string,
  patch: UpdateBoardInput,
): Promise<Board> {
  await simulateNetworkDelay();

  const updated = mockDb.updateBoard(id, patch);
  if (!updated) {
    throw new Error(`Board with id "${id}" was not found.`);
  }
  return updated;
}

export async function deleteBoard(id: string): Promise<void> {
  await simulateNetworkDelay();
  mockDb.deleteBoard(id);
}
