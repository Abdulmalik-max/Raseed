import { useEffect, useState } from 'react';

/**
 * Debounce a rapidly changing value (e.g., catalog search input).
 */
export function useDebounce<T>(value: T, delay = 180): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
