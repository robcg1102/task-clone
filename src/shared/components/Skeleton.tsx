import { cn } from '@/shared/utils/cn';

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('skeleton rounded-md', className)} aria-hidden="true" />
  );
}

export function BoardCardSkeleton() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700/60 dark:bg-surface-dark-subtle">
      <Skeleton className="h-3 w-16 rounded-full" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-full" />
      <div className="mt-4 flex gap-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

export function TaskCardSkeleton() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700/60 dark:bg-surface-dark-subtle">
      <Skeleton className="h-3 w-12 rounded-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
      <Skeleton className="mt-3 h-3 w-1/3" />
    </div>
  );
}

export function ColumnSkeleton() {
  return (
    <div className="flex w-72 shrink-0 flex-col gap-2 rounded-xl bg-surface-muted p-2 dark:bg-surface-dark-muted/50">
      <Skeleton className="mx-1 mt-1 h-4 w-24" />
      <TaskCardSkeleton />
      <TaskCardSkeleton />
    </div>
  );
}
