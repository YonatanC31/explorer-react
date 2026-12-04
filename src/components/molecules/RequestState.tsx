import { Button } from '../atoms/Button';

interface LoadingStateProps {
  message?: string;
}
interface ErrorStateProps {
  message: string;
  title?: string;
  heading?: 'h1' | 'h2';
  onRetry?: () => void;
}

export function LoadingState({ message = 'Cargando países…' }: LoadingStateProps) {
  return (
    <div className="request-state" role="status">
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({
  message,
  title = 'No se pudieron cargar los países',
  heading: Heading = 'h2',
  onRetry,
}: ErrorStateProps) {
  return (
    <section className="request-state" role="alert">
      <Heading>{title}</Heading>
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>Volver a intentar</Button>}
    </section>
  );
}
