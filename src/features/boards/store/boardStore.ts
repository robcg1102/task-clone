import { create } from 'zustand';
import type {
  Board,
  CreateBoardInput,
  UpdateBoardInput,
} from '@/features/boards/types';
import * as boardService from '@/features/boards/services/boardService';
import type { AsyncStatus } from '@/shared/types';

interface BoardState {
  boards: Board[];
  status: AsyncStatus;
  error: string | null;

  fetchBoards: () => Promise<void>;
  addBoard: (input: CreateBoardInput) => Promise<Board>;
  editBoard: (id: string, patch: UpdateBoardInput) => Promise<void>;
  removeBoard: (id: string) => Promise<void>;
}

export const useBoardStore = create<BoardState>()((set, get) => ({
  boards: [],
  status: 'idle',
  error: null,

  fetchBoards: async () => {
    set({ status: 'loading', error: null });
    try {
      const boards = await boardService.getBoards();
      set({ boards, status: 'success' });
    } catch (err) {
      set({
        status: 'error',
        error: err instanceof Error ? err.message : 'Failed to load boards.',
      });
    }
  },

  addBoard: async (input) => {
    const board = await boardService.createBoard(input);
    set({ boards: [...get().boards, board] });
    return board;
  },

  editBoard: async (id, patch) => {
    const updated = await boardService.updateBoard(id, patch);
    set({
      boards: get().boards.map((board) => (board.id === id ? updated : board)),
    });
  },

  removeBoard: async (id) => {
    await boardService.deleteBoard(id);
    set({ boards: get().boards.filter((board) => board.id !== id) });
  },
}));
