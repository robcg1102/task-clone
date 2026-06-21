import { Link, Outlet } from 'react-router-dom';
import { useTheme } from '@/shared/hooks/useTheme';
import { SunIcon, MoonIcon, LayoutIcon } from '@/shared/components/icons';

export function AppLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex h-screen flex-col bg-surface-subtle dark:bg-surface-dark">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-surface-dark-subtle sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-600 text-white">
            <LayoutIcon width={16} height={16} />
          </span>
          <span className="text-sm font-bold tracking-tight">BoardFlow</span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="focus-ring rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-surface-dark-muted dark:hover:text-slate-200"
        >
          {theme === 'dark' ? (
            <SunIcon width={18} height={18} />
          ) : (
            <MoonIcon width={18} height={18} />
          )}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
