import type { ReactNode } from 'react';
import './EmptyState.scss';

interface EmptyStateProps {
  title: string;
  hint?: string;
  children?: ReactNode;
}

function EmptyState({ title, hint, children }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      {hint && <p className="empty-state__hint">{hint}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}

export default EmptyState;
