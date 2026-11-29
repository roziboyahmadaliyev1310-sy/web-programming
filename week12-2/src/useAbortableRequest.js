import { useCallback, useEffect, useRef } from 'react';

// Keep one active request per component and abort it before starting another.
export function useAbortableRequest() {
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const makeController = useCallback(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    return controller;
  }, []);

  return makeController;
}
