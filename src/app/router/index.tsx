import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/AppLayout';
import { Loader } from '@/shared/components/Loader';

const DashboardPage = lazy(
  () => import('@/features/boards/pages/DashboardPage'),
);
const BoardPage = lazy(() => import('@/features/boards/pages/BoardPage'));
const NotFoundPage = lazy(() => import('@/app/layouts/NotFoundPage'));

function PageFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <Loader size="lg" label="Loading page" />
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageFallback />}>
      <Component />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: withSuspense(DashboardPage) },
      { path: 'board/:id', element: withSuspense(BoardPage) },
      { path: 'not-found', element: withSuspense(NotFoundPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
