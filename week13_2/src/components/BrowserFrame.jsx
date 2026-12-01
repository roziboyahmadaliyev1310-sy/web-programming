import { useEffect, useRef } from 'react';
import { MemoryRouter, useLocation, useNavigate, useNavigationType } from 'react-router-dom';

// A small fake browser window. Each demo gets its OWN router (MemoryRouter keeps the
// history in memory), so clicking inside a demo never changes this page's real URL.
export default function BrowserFrame({ initialPath = '/', children, onNavigate, label = 'Demo app', frameKey }) {
  return (
    <div className="browser" aria-label={label} role="group">
      <MemoryRouter key={frameKey} initialEntries={[initialPath]}>
        <AddressBar />
        <LocationReporter onNavigate={onNavigate} />
        <div className="browser-body">{children}</div>
      </MemoryRouter>
    </div>
  );
}

function AddressBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const url = `${location.pathname}${location.search}${location.hash}`;
  return (
    <div className="browser-bar">
      <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
      {/* navigate(-1) and navigate(1) move through history like the browser's own buttons. */}
      <button type="button" className="browser-btn" aria-label="Back" onClick={() => navigate(-1)}>←</button>
      <button type="button" className="browser-btn" aria-label="Forward" onClick={() => navigate(1)}>→</button>
      <span className="browser-url" aria-label="Current URL">ruziboy.dev{url}</span>
    </div>
  );
}

// Tells the parent every time the demo's location changes (used by the console logs).
function LocationReporter({ onNavigate }) {
  const location = useLocation();
  const type = useNavigationType(); // PUSH, REPLACE or POP
  const callback = useRef(onNavigate);
  const lastKey = useRef(null);
  callback.current = onNavigate;
  useEffect(() => {
    if (lastKey.current === location.key) return; // StrictMode runs effects twice in development
    lastKey.current = location.key;
    callback.current?.(`${type} ${location.pathname}${location.search}`, location, type);
  }, [location, type]);
  return null;
}
