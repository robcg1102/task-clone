import { useState } from 'react';
import { Modal } from '@/shared/components/Modal';
import { Input } from '@/shared/components/Input';
import { TextArea } from '@/shared/components/TextArea';
import { Button } from '@/shared/components/Button';
import { ConfirmDialog } from '@/shared/components/ConfirmDialog';
import { LabelPicker } from '@/features/tasks/components/LabelPicker';
import { useModal } from '@/shared/hooks/useModal';
import {
  COLUMN_IDS,
  COLUMN_LABELS,
  PRIORITIES,
  PRIORITY_LABELS,
  type ColumnId,
  type Priority,
} from '@/shared/constants';
import type { Task, TaskLabel } from '@/features/tasks/types';
import { TrashIcon } from '@/shared/components/icons';

export interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
  defaultColumnId?: ColumnId;
  onSubmit: (input: {
    title: string;
    description: string;
    priority: Priority;
    assignee: string | null;
    labels: TaskLabel[];
    columnId: ColumnId;
  }) => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
}

export function TaskFormModal({
  isOpen,
  onClose,
  task,
  defaultColumnId = 'todo',
  onSubmit,
  onDelete,
}: TaskFormModalProps) {
  if (!isOpen) return null;

  return (
    <TaskFormModalContent
      key={task?.id ?? 'new'}
      isOpen={isOpen}
      onClose={onClose}
      task={task}
      defaultColumnId={defaultColumnId}
      onSubmit={onSubmit}
      onDelete={onDelete}
    />
  );
}

function TaskFormModalContent({
  isOpen,
  onClose,
  task,
  defaultColumnId = 'todo',
  onSubmit,
  onDelete,
}: TaskFormModalProps) {
  const isEditing = Boolean(task);
  const deleteConfirm = useModal();

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState<Priority>(
    task?.priority ?? 'medium',
  );
  const [assignee, setAssignee] = useState(task?.assignee ?? '');
  const [columnId, setColumnId] = useState<ColumnId>(
    task?.columnId ?? defaultColumnId,
  );
  const [labels, setLabels] = useState<TaskLabel[]>(task?.labels ?? []);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError('Title is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        priority,
        assignee: assignee.trim() || null,
        labels,
        columnId,
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!onDelete) return;
    setIsDeleting(true);
    try {
      await onDelete();
      deleteConfirm.close();
      onClose();
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={isEditing ? 'Edit task' : 'Create task'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Title"
            name="title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (titleError) setTitleError(null);
            }}
            error={titleError ?? undefined}
            placeholder="e.g. Design landing page hero section"
            autoFocus
          />

          <TextArea
            label="Description"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add more context about this task…"
          />

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Column
              </label>
              <select
                value={columnId}
                onChange={(event) =>
                  setColumnId(event.target.value as ColumnId)
                }
                className="focus-ring h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-surface-dark-muted dark:text-slate-100"
              >
                {COLUMN_IDS.map((id) => (
                  <option key={id} value={id}>
                    {COLUMN_LABELS[id]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Priority
              </label>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as Priority)
                }
                className="focus-ring h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-surface-dark-muted dark:text-slate-100"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Input
            label="Assignee"
            name="assignee"
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            placeholder="e.g. Dana Lin"
          />

          <LabelPicker selectedLabels={labels} onChange={setLabels} />

          <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-700">
            {isEditing && onDelete ? (
              <button
                type="button"
                onClick={deleteConfirm.open}
                className="focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
              >
                <TrashIcon width={15} height={15} />
                Delete
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                {isEditing ? 'Save changes' : 'Create task'}
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete task"
        message={`Are you sure you want to delete "${task?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={deleteConfirm.close}
      />
    </>
  );
}
