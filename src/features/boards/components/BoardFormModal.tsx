import { useState } from 'react';
import { Modal } from '@/shared/components/Modal';
import { Input } from '@/shared/components/Input';
import { TextArea } from '@/shared/components/TextArea';
import { Button } from '@/shared/components/Button';
import { cn } from '@/shared/utils/cn';
import type { Board } from '@/features/boards/types';

const BOARD_COLORS = [
  '#4F46E5',
  '#0EA5E9',
  '#16A34A',
  '#D97706',
  '#DB2777',
  '#7C3AED',
];

export interface BoardFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  board?: Board;
  onSubmit: (input: {
    name: string;
    description: string;
    color: string;
  }) => Promise<void> | void;
}

export function BoardFormModal({
  isOpen,
  onClose,
  board,
  onSubmit,
}: BoardFormModalProps) {
  if (!isOpen) return null;

  return (
    <BoardFormModalContent
      key={board?.id ?? 'new'}
      isOpen={isOpen}
      onClose={onClose}
      board={board}
      onSubmit={onSubmit}
    />
  );
}

function BoardFormModalContent({
  isOpen,
  onClose,
  board,
  onSubmit,
}: BoardFormModalProps) {
  const isEditing = Boolean(board);

  const [name, setName] = useState(board?.name ?? '');
  const [description, setDescription] = useState(board?.description ?? '');
  const [color, setColor] = useState(board?.color ?? BOARD_COLORS[0]!);
  const [nameError, setNameError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim()) {
      setNameError('Board name is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        color,
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit board' : 'Create board'}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Board name"
          name="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (nameError) setNameError(null);
          }}
          error={nameError ?? undefined}
          placeholder="e.g. Product Launch Q3"
          autoFocus
        />

        <TextArea
          label="Description"
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What is this board for?"
          rows={3}
        />

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Color
          </span>
          <div className="flex gap-2">
            {BOARD_COLORS.map((boardColor) => (
              <button
                key={boardColor}
                type="button"
                onClick={() => setColor(boardColor)}
                aria-label={`Color ${boardColor}`}
                style={{ backgroundColor: boardColor }}
                className={cn(
                  'h-7 w-7 rounded-full transition-transform hover:scale-110',
                  color === boardColor &&
                    'ring-2 ring-slate-900 ring-offset-2 dark:ring-white dark:ring-offset-surface-dark-subtle',
                )}
              />
            ))}
          </div>
        </div>

        <div className="mt-2 flex justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-700">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {isEditing ? 'Save changes' : 'Create board'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
