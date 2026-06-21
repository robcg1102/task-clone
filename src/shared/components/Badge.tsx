import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'colored';
}

export function Badge({
  className,
  variant = 'neutral',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        variant === 'neutral' &&
          'bg-slate-100 text-slate-700 dark:bg-surface-dark-muted dark:text-slate-300',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
