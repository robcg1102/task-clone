import { useState } from 'react';
import { LABEL_COLORS, type LabelColorId } from '@/shared/constants';
import type { TaskLabel } from '@/features/tasks/types';
import { generateId } from '@/shared/utils/generateId';
import { cn } from '@/shared/utils/cn';
import { TagIcon } from '@/shared/components/icons';

export interface LabelPickerProps {
  selectedLabels: TaskLabel[];
  onChange: (labels: TaskLabel[]) => void;
}

export function LabelPicker({ selectedLabels, onChange }: LabelPickerProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState<LabelColorId>('blue');

  function handleAdd() {
    const trimmed = name.trim();
    if (!trimmed) return;

    const newLabel: TaskLabel = {
      id: generateId('label'),
      name: trimmed,
      color,
    };
    onChange([...selectedLabels, newLabel]);
    setName('');
  }

  function handleRemove(labelId: string) {
    onChange(selectedLabels.filter((label) => label.id !== labelId));
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
        <TagIcon width={14} height={14} />
        Labels
      </span>

      {selectedLabels.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedLabels.map((label) => (
            <button
              key={label.id}
              type="button"
              onClick={() => handleRemove(label.id)}
              className={cn(
                'group inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-white transition-opacity hover:opacity-80',
                LABEL_COLOR_BG[label.color],
              )}
              title="Remove label"
            >
              {label.name}
              <span aria-hidden="true">&times;</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {LABEL_COLORS.map((labelColor) => (
            <button
              key={labelColor.id}
              type="button"
              onClick={() => setColor(labelColor.id)}
              aria-label={`Color ${labelColor.id}`}
              className={cn(
                'h-5 w-5 rounded-full ring-offset-1 transition-transform hover:scale-110',
                labelColor.className,
                color === labelColor.id &&
                  'ring-2 ring-slate-900 dark:ring-white',
              )}
            />
          ))}
        </div>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              handleAdd();
            }
          }}
          placeholder="New label name"
          className="focus-ring h-8 flex-1 rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 placeholder:text-slate-400 dark:border-slate-600 dark:bg-surface-dark-muted dark:text-slate-100"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="focus-ring rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 dark:bg-surface-dark-muted dark:text-slate-300 dark:hover:bg-slate-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}

const LABEL_COLOR_BG: Record<LabelColorId, string> = {
  green: 'bg-emerald-500',
  yellow: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
  purple: 'bg-violet-500',
  blue: 'bg-sky-500',
};
