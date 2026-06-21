import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { AppRouter } from '@/app/router';

export function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}
