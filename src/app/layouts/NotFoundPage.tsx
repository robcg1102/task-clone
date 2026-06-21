import { Link } from 'react-router-dom';
import { Button } from '@/shared/components/Button';

export default function NotFoundPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-brand-600 dark:text-brand-400">
        404
      </p>
      <h1 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        The board or page you're looking for doesn't exist or may have been
        deleted.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to boards</Button>
      </Link>
    </div>
  );
}
