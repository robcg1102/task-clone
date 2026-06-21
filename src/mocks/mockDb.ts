import type { Board } from '@/features/boards/types';
import type { Task } from '@/features/tasks/types';
import { createSeedData } from '@/mocks/seedData';

const DB_STORAGE_KEY = 'trello-clone:db';

interface MockDatabase {
  boards: Board[];
  tasks: Task[];
}

function loadFromStorage(): MockDatabase | null {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MockDatabase;
  } catch {
    return null;
  }
}

function saveToStorage(db: MockDatabase): void {
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
  } catch {
  }
}


class MockDb {
  private boards: Board[];
  private tasks: Task[];

  constructor() {
    const persisted = loadFromStorage();
    if (persisted) {
      this.boards = persisted.boards;
      this.tasks = persisted.tasks;
    } else {
      const seed = createSeedData();
      this.boards = seed.boards;
      this.tasks = seed.tasks;
      this.persist();
    }
  }

  private persist(): void {
    saveToStorage({ boards: this.boards, tasks: this.tasks });
  }


  getBoards(): Board[] {
    return [...this.boards];
  }

  getBoardById(id: string): Board | undefined {
    return this.boards.find((board) => board.id === id);
  }

  insertBoard(board: Board): Board {
    this.boards.push(board);
    this.persist();
    return board;
  }

  updateBoard(id: string, patch: Partial<Board>): Board | undefined {
    const index = this.boards.findIndex((board) => board.id === id);
    if (index === -1) return undefined;

    const current = this.boards[index]!;
    const updated: Board = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    this.boards[index] = updated;
    this.persist();
    return updated;
  }

  deleteBoard(id: string): void {
    this.boards = this.boards.filter((board) => board.id !== id);
    this.tasks = this.tasks.filter((task) => task.boardId !== id);
    this.persist();
  }

  getTasks(boardId?: string): Task[] {
    const all = [...this.tasks];
    if (!boardId) return all;
    return all.filter((task) => task.boardId === boardId);
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  insertTask(task: Task): Task {
    this.tasks.push(task);
    this.persist();
    return task;
  }

  updateTask(id: string, patch: Partial<Task>): Task | undefined {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) return undefined;

    const current = this.tasks[index]!;
    const updated: Task = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    this.tasks[index] = updated;
    this.persist();
    return updated;
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.persist();
  }

  reset(): void {
    const seed = createSeedData();
    this.boards = seed.boards;
    this.tasks = seed.tasks;
    this.persist();
  }
}

export const mockDb = new MockDb();
