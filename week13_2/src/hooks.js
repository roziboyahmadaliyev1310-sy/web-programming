import { useRef, useState } from 'react';

// Shared console log state for pages that show a Console Event Log.
export function useConsoleLog(initialMessage) {
  const nextId = useRef(1);
  const [entries, setEntries] = useState(() => [{ id: 0, time: timeNow(), message: initialMessage }]);
  function log(message) {
    const id = nextId.current++;
    setEntries(prev => [...prev.slice(-199), { id, time: timeNow(), message }]);
  }
  function clear() {
    setEntries([{ id: nextId.current++, time: timeNow(), message: 'Console cleared.' }]);
  }
  return { entries, log, clear };
}

function timeNow() {
  return new Date().toLocaleTimeString([], { hour12: false });
}
