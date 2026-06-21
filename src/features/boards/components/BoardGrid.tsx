import type { BoardSummary } from '@/features/boards/types';
import { BoardCard } from '@/features/boards/components/BoardCard';
import { BoardCardSkeleton } from '@/shared/components/Skeleton';
import { EmptyState } from '@/shared/components/EmptyState';
import { ErrorState } from '@/shared/components/ErrorState';
import { Button } from '@/shared/components/Button';
import { LayoutIcon, PlusIcon } from '@/shared/components/icons';

export interface BoardGridProps {
  boards: BoardSummary[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onCreateBoard: () => void;
  onEditBoard: (board: BoardSummary) => void;
  onDeleteBoard: (board: BoardSummary) => void;
}

export function BoardGrid({
  boards,
  isLoading,
  error,
  onRetry,
  onCreateBoard,
  onEditBoard,
  onDeleteBoard,
}: BoardGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <BoardCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (boards.length === 0) {
    return (
      <EmptyState
        icon={<LayoutIcon width={28} height={28} />}
        title="No boards yet"
        description="Create your first board to start organizing tasks."
        action={
          <Button onClick={onCreateBoard} size="sm">
            <PlusIcon width={16} height={16} />
            Create board
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {boards.map((board) => (
        <BoardCard
          key={board.id}
          board={board}
          onEdit={() => onEditBoard(board)}
          onDelete={() => onDeleteBoard(board)}
        />
      ))}
    </div>
  );
}
