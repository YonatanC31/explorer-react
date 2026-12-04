export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

export interface AsyncResource<T> {
  state: AsyncState<T>;
  retry: () => void;
}
