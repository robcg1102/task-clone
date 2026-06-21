import { MOCK_LATENCY_MS } from '@/shared/constants';

export function simulateNetworkDelay(): Promise<void> {
  const { min, max } = MOCK_LATENCY_MS;
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
}


export class MockApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MockApiError';
  }
}


export function maybeThrowRandomError(rate = 0): void {
  if (Math.random() < rate) {
    throw new MockApiError('Simulated network error. Please try again.');
  }
}
