import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/**
 * Purposeful empty state with clear message and optional single action.
 */
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div className={cn('empty-state', className)}>
      {icon && (
        <div className="mb-2 text-muted d-inline-flex align-items-center justify-content-center">
          {icon}
        </div>
      )}
      <h3 className="fw-bold mb-1" style={{ fontSize: '1.05rem' }}>
        {title}
      </h3>
      {description && (
        <p className="text-secondary mb-3 mx-auto" style={{ fontSize: '0.86rem', maxWidth: '420px' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
