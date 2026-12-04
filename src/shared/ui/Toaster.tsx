import { useToastStore } from '../store/toastStore';
import './Toaster.scss';

function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);

  return (
    <div className="toaster" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toaster__item toaster__item--${toast.tone}`}>
          <span>{toast.message}</span>
          <button
            type="button"
            className="toaster__close"
            aria-label="Закрити повідомлення"
            onClick={() => dismiss(toast.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toaster;
