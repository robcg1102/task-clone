import { useEffect, useState } from 'react';
import { useBoards } from '@/features/boards/hooks/useBoards';
import { useTaskStore } from '@/features/tasks/store/taskStore';
import { BoardGrid } from '@/features/boards/components/BoardGrid';
import { BoardFormModal } from '@/features/boards/components/BoardFormModal';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import { Button } from '@/shared/components/Button';
import { useModal } from '@/shared/hooks/useModal';
import { PlusIcon } from '@/shared/components/icons';
import type { BoardSummary } from '@/features/boards/types';

export default function DashboardPage() {
  const {
    boards,
    isLoading,
    error,
    addBoard,
    editBoard,
    removeBoard,
    refetch,
  } = useBoards();
  const fetchAllTasks = useTaskStore((state) => state.fetchTasks);

  const createModal = useModal();
  const editModal = useModal();
  const deleteDialog = useModal();

  const [activeBoard, setActiveBoard] = useState<BoardSummary | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchAllTasks();
  }, [fetchAllTasks]);

  function handleEditClick(board: BoardSummary) {
    setActiveBoard(board);
    editModal.open();
  }

  function handleDeleteClick(board: BoardSummary) {
    setActiveBoard(board);
    deleteDialog.open();
  }

  async function handleDeleteConfirm() {
    if (!activeBoard) return;
    setIsDeleting(true);
    try {
      await removeBoard(activeBoard.id);
      deleteDialog.close();
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Your boards
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {boards.length} board{boards.length === 1 ? '' : 's'}
          </p>
        </div>
        <Button onClick={createModal.open}>
          <PlusIcon width={16} height={16} />
          New board
        </Button>
      </div>

      <div className="mt-6">
        <BoardGrid
          boards={boards}
          isLoading={isLoading}
          error={error}
          onRetry={refetch}
          onCreateBoard={createModal.open}
          onEditBoard={handleEditClick}
          onDeleteBoard={handleDeleteClick}
        />
      </div>

      <BoardFormModal
        isOpen={createModal.isOpen}
        onClose={createModal.close}
        onSubmit={async (input) => {
          await addBoard(input);
        }}
      />

      <BoardFormModal
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        board={activeBoard ?? undefined}
        onSubmit={async (input) => {
          if (activeBoard) await editBoard(activeBoard.id, input);
        }}
      />

      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete board"
        message={`Are you sure you want to delete "${activeBoard?.name}"? All of its tasks will be deleted too. This action cannot be undone.`}
        confirmLabel="Delete"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={deleteDialog.close}
      />
    </div>
  );
}
