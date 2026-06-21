export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';


export interface AsyncState {
  status: AsyncStatus;
  error: string | null;
}

export type Theme = 'light' | 'dark';


export type PartialExcept<T, K extends keyof T> = Partial<Omit<T, K>> &
  Pick<T, K>;
