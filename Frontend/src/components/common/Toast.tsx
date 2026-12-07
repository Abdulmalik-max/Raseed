import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/useUiStore';

/**
 * Accessible live-region toast notification.
 */
export function Toast() {
  const toast = useUiStore((s) => s.toast);

  return (
    <div
      className={cn('toast-app', toast.visible && 'show')}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span>{toast.message}</span>
    </div>
  );
}
