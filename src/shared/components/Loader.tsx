import { cn } from '@/shared/utils/cn';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

const SIZE_CLASSES: Record<NonNullable<LoaderProps['size']>, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-9 w-9 border-[3px]',
};

export function Loader({
  size = 'md',
  className,
  label = 'Loading',
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn('inline-flex items-center justify-center', className)}
    >
      <span
        className={cn(
          'animate-spin rounded-full border-brand-600 border-t-transparent dark:border-brand-400',
          SIZE_CLASSES[size],
        )}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
