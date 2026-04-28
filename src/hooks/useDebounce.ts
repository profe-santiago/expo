// Hook genérico de debounce.
// Retrasa la actualización de un valor hasta que el usuario deja de cambiar el input.

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}