import { useEffect, useMemo } from 'react';
import { useBoardStore } from '@/features/boards/store/boardStore';
import { useTaskStore } from '@/features/tasks/store/taskStore';
import { COLUMN_IDS } from '@/shared/constants';
import type { BoardSummary } from '@/features/boards/types';

export function useBoards() {
  const boards = useBoardStore((state) => state.boards);
  const status = useBoardStore((state) => state.status);
  const error = useBoardStore((state) => state.error);
  const fetchBoards = useBoardStore((state) => state.fetchBoards);
  const addBoard = useBoardStore((state) => state.addBoard);
  const editBoard = useBoardStore((state) => state.editBoard);
  const removeBoard = useBoardStore((state) => state.removeBoard);

  const tasks = useTaskStore((state) => state.tasks);

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  const boardSummaries = useMemo<BoardSummary[]>(() => {
    return boards.map((board) => {
      const boardTasks = tasks.filter((task) => task.boardId === board.id);
      return {
        ...board,
        columnCount: COLUMN_IDS.length,
        taskCount: boardTasks.length,
      };
    });
  }, [boards, tasks]);

  return {
    boards: boardSummaries,
    status,
    error,
    isLoading: status === 'loading',
    addBoard,
    editBoard,
    removeBoard,
    refetch: fetchBoards,
  };
}
