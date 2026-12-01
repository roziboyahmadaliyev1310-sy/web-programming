import { useEffect, useState } from 'react';
import Hub from './pages/Hub.jsx';
import Task1Portfolio from './pages/Task1Portfolio.jsx';
import Task2Catalog from './pages/Task2Catalog.jsx';
import Task3StudyGuide from './pages/Task3StudyGuide.jsx';
import Task4RouterLab from './pages/Task4RouterLab.jsx';
import Task5Quiz from './pages/Task5Quiz.jsx';
import NotFound from './pages/NotFound.jsx';
import { STUDENT } from './data/student.js';

// Pages of this hub. Every demo INSIDE the pages runs its own React Router, and React Router
// does not allow one router inside another, so the hub switches pages with a tiny hash
// "router" of its own: #/task1, #/task2 ... (refresh-safe on GitHub Pages).
const PAGES = [
  { path: '/', label: 'Week 13_2 Hub', Component: Hub },
  { path: '/task1', label: 'Task 1: Portfolio SPA', Component: Task1Portfolio },
  { path: '/task2', label: 'Task 2: Course Catalog', Component: Task2Catalog },
  { path: '/task3', label: 'Task 3: Study Guide (1–4)', Component: Task3StudyGuide },
  { path: '/task4', label: 'Task 4: Router Lab (01–07)', Component: Task4RouterLab },
  { path: '/task5', label: 'Task 5: Sprint Quiz', Component: Task5Quiz },
];

function readHashPath() {
  const path = window.location.hash.replace(/^#/, '') || '/';
  return path.startsWith('/') ? path : `/${path}`;
}

// Keeps the current "#/path" in state and updates it when the hash changes.
function useHashPath() {
  const [path, setPath] = useState(readHashPath);
  useEffect(() => {
    const onChange = () => {
      setPath(readHashPath());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

// index.html sets data-theme before React loads, so the first paint already has the right colors.
function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-switching'); // fade colors only while switching
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#08130E' : '#FFFFFF');
    window.setTimeout(() => root.classList.remove('theme-switching'), 300);
    try { localStorage.setItem('theme', next); } catch { /* storage may be unavailable */ }
    setTheme(next);
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'}>
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  );
}

export default function App() {
  const path = useHashPath();
  const page = PAGES.find(item => item.path === path);
  const Page = page ? page.Component : NotFound;

  return (
    <>
      {/* With HashRouter a plain href="#main" would be read as a route, so move focus by hand. */}
      <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to main content</a>
      <nav className="topnav" aria-label="Week 13_2 pages">
        <div className="container topnav-inner">
          <div className="owner">
            <strong>{STUDENT.name}</strong>
            <span>ID {STUDENT.id}</span>
          </div>
          <div className="nav-pills">
            {PAGES.map(item => (
              <a key={item.path} href={`#${item.path}`} className="nav-pill" aria-current={item.path === path ? 'page' : undefined}>{item.label}</a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </nav>
      <main className="container page" id="main" tabIndex={-1}>
        {/* key remounts the page when switching, so each task starts fresh */}
        <Page key={path} path={path} />
      </main>
      <footer className="site-footer">
        <div className="container">© 2026 {STUDENT.name} ({STUDENT.id}) · Web Programming · Week 13_2</div>
      </footer>
    </>
  );
}
