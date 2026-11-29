import { useEffect, useState } from 'react';
import SourceCode from './SourceCode.jsx';
import UserExercise from './UserExercise.jsx';
import studySource from './StudyGuide.jsx?raw';
import userSource from './UserExercise.jsx?raw';
import abortSource from '../useAbortableRequest.js?raw';

export default function StudyGuide() {
  const [count, setCount] = useState(0);
  const [width, setWidth] = useState(() => window.innerWidth);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('week12-2-theme') || 'light'; }
    catch { return 'light'; }
  });

  useEffect(() => {
    document.title = `Count ${count} · Week 12_2`;
    return () => { document.title = 'Week 12_2 · React Effects & useEffect'; };
  }, [count]);

  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    try { localStorage.setItem('week12-2-theme', theme); }
    catch { /* The theme still works when storage is unavailable. */ }
  }, [theme]);

  const files = [
    { label: 'StudyGuide.jsx', source: studySource },
    { label: 'UserExercise.jsx', source: userSource },
    { label: 'AbortController Pattern', source: abortSource },
  ];

  return (
    <div className="task-stack study-stack">
      <article className="panel study-card"><div className="study-title"><span className="task-badge">01</span><div><h2>Counter updates document.title</h2><p className="secondary">An effect synchronizes the browser tab title with the counter.</p></div></div><div className="inline-controls"><button className="button primary" type="button" onClick={() => setCount(value => value + 1)}>Count: {count}</button><span className="secondary">Look at this tab’s title.</span></div></article>
      <article className="panel study-card"><div className="study-title"><span className="task-badge">02</span><div><h2>Fetch a User from an API (JSONPlaceholder)</h2><p className="secondary">Choose a user ID to fetch real profile fields with loading, errors, and request cleanup.</p></div></div><UserExercise /></article>
      <article className="panel study-card"><div className="study-title"><span className="task-badge">03</span><div><h2>Live window width tracker</h2><p className="secondary">The resize listener updates this measurement and is removed on cleanup.</p></div></div><div className="width-readout"><strong>{width}</strong><span>pixels wide</span></div></article>
      <article className={`panel study-card demo-theme ${theme}`}><div className="study-title"><span className="task-badge">04</span><div><h2>Theme switcher</h2><p className="secondary">Your preference is restored with a lazy state initializer.</p></div></div><div className="inline-controls"><span className="theme-label">{theme === 'light' ? 'Light theme' : 'Midnight theme'}</span><button className="button primary" type="button" onClick={() => setTheme(value => value === 'light' ? 'dark' : 'light')}>Switch theme</button></div></article>
      <SourceCode files={files} />
    </div>
  );
}
