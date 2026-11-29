import { useEffect, useState } from 'react';
import WeatherDashboard from './components/WeatherDashboard.jsx';
import GitHubFinder from './components/GitHubFinder.jsx';
import StudyGuide from './components/StudyGuide.jsx';
import EffectsLab from './components/EffectsLab.jsx';
import SprintQuiz from './components/SprintQuiz.jsx';

const tabs = [
  { id: 'weather', label: 'Task 1: Weather', Component: WeatherDashboard },
  { id: 'github', label: 'Task 2: GitHub', Component: GitHubFinder },
  { id: 'study', label: 'Task 3: Study Guide', Component: StudyGuide },
  { id: 'effects', label: 'Task 4: Effects Lab', Component: EffectsLab },
  { id: 'quiz', label: 'Task 5: Sprint Quiz', Component: SprintQuiz },
];

function initialTheme() {
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch { /* Storage may be unavailable. */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [active, setActive] = useState('weather');
  const [visited, setVisited] = useState(['weather']);
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#08130E' : '#FFFFFF');
    try { localStorage.setItem('theme', theme); }
    catch { /* The theme still works when storage is unavailable. */ }
  }, [theme]);

  useEffect(() => {
    const syncTheme = (event) => {
      if (event.key === 'theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
        setTheme(event.newValue);
      }
    };
    window.addEventListener('storage', syncTheme);
    return () => window.removeEventListener('storage', syncTheme);
  }, []);

  return <main className="app-shell">
    <header className="site-header"><div><p className="kicker">FRIDAY · WEEK 12</p><h1>Week 12_2: React Effects &amp; useEffect (Friday)</h1><p className="lede">APIs, effects, cleanup patterns, and a quick knowledge check.</p></div><div className="header-actions"><button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} aria-pressed={theme === 'dark'} onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')}><span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span></button><span className="header-mark">useEffect<span>( )</span></span></div></header>
    <nav className="main-tabs" aria-label="Week 12 Friday tasks" role="tablist">{tabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={`main-tab${active === tab.id ? ' active' : ''}`} onClick={() => { setActive(tab.id); setVisited(current => current.includes(tab.id) ? current : [...current, tab.id]); }}>{tab.label}</button>)}</nav>
    <div className="tab-content">{tabs.map(({ id, Component }) => visited.includes(id) && <section className="tab-panel" key={id} role="tabpanel" hidden={active !== id}><Component /></section>)}</div>
    <footer className="site-footer">Week 12_2 · React Effects &amp; useEffect <span>React · Vite · JavaScript</span></footer>
  </main>;
}
