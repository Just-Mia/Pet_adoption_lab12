import Button from './Button';
import './ErrorState.scss';

interface ErrorStateProps {
  message: string;
  title?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
}

function ErrorState({ message, title = 'Щось пішло не так', onRetry, isRetrying = false }: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <p className="error-state__title">{title}</p>
      <p className="error-state__message">{message}</p>
      {onRetry && (
        <Button variant="secondary" isLoading={isRetrying} onClick={onRetry}>
          {isRetrying ? 'Повторюємо…' : 'Спробувати ще'}
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
