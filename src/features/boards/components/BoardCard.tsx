import { useNavigate } from 'react-router-dom';
import type { BoardSummary } from '@/features/boards/types';
import { Card } from '@/shared/components/Card';
import { Dropdown, type DropdownItem } from '@/shared/components/Dropdown';
import {
  MoreIcon,
  LayoutIcon,
  CheckSquareIcon,
  EditIcon,
  TrashIcon,
} from '@/shared/components/icons';
import { formatDate } from '@/shared/utils/date';

export interface BoardCardProps {
  board: BoardSummary;
  onEdit: () => void;
  onDelete: () => void;
}

export function BoardCard({ board, onEdit, onDelete }: BoardCardProps) {
  const navigate = useNavigate();

  const menuItems: DropdownItem[] = [
    {
      id: 'edit',
      label: 'Edit board',
      icon: <EditIcon width={14} height={14} />,
      onSelect: onEdit,
    },
    {
      id: 'delete',
      label: 'Delete board',
      icon: <TrashIcon width={14} height={14} />,
      destructive: true,
      onSelect: onDelete,
    },
  ];

  return (
    <Card
      interactive
      onClick={() => navigate(`/board/${board.id}`)}
      className="flex flex-col p-4"
    >
      <div className="flex items-start justify-between">
        <span
          className="h-2 w-10 rounded-full"
          style={{ backgroundColor: board.color }}
          aria-hidden="true"
        />
        <Dropdown
          trigger={
            <span className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-surface-dark-muted dark:hover:text-slate-300">
              <MoreIcon width={16} height={16} />
            </span>
          }
          items={menuItems}
        />
      </div>

      <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
        {board.name}
      </h3>
      {board.description && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {board.description}
        </p>
      )}

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
        <span className="flex items-center gap-1">
          <LayoutIcon width={13} height={13} />
          {board.columnCount} columns
        </span>
        <span className="flex items-center gap-1">
          <CheckSquareIcon width={13} height={13} />
          {board.taskCount} tasks
        </span>
      </div>

      <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-600">
        Updated {formatDate(board.updatedAt)}
      </p>
    </Card>
  );
}
