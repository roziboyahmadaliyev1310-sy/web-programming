import { useState } from 'react';
import Hub from './pages/Hub.jsx';
import Task1ProfileEditor from './pages/Task1ProfileEditor.jsx';
import Task2Wizard from './pages/Task2Wizard.jsx';
import Task3StudyGuide from './pages/Task3StudyGuide.jsx';
import Task4Feedback from './pages/Task4Feedback.jsx';
import Task5Lab from './pages/Task5Lab.jsx';
import Task6Quiz from './pages/Task6Quiz.jsx';
import { STUDENT } from './data/student.js';

// Every page in one list: the nav bar and the page switch both read from it.
const PAGES = [
  { id: 'hub', label: 'Week 13_2 Hub', Component: Hub },
  { id: 'task1', label: 'Task 1: Profile Editor (HW)', Component: Task1ProfileEditor },
  { id: 'task2', label: 'Task 2: Multi-Step Wizard', Component: Task2Wizard },
  { id: 'task3', label: 'Task 3: Study Guide (1-3)', Component: Task3StudyGuide },
  { id: 'task4', label: 'Task 4: Feedback Form', Component: Task4Feedback },
  { id: 'task5', label: 'Task 5: Forms Lab (01-11)', Component: Task5Lab },
  { id: 'task6', label: 'Task 6: Sprint Quiz', Component: Task6Quiz },
];

// index.html sets data-theme before React loads, so the first paint already has the right colors.
function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function App() {
  // Simple state-based routing: the current page id lives in state.
  const [pageId, setPageId] = useState('hub');
  const [theme, setTheme] = useState(currentTheme);

  // Switch the theme inside the click handler (no effect needed) and save it
  // under the same "theme" key the other weeks use.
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
  const { Component } = PAGES.find(page => page.id === pageId);

  function openPage(id) {
    setPageId(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="app">
      <nav className="topnav" aria-label="Week 13 pages">
        <div className="container topnav-inner">
          <div className="owner">
            <strong>{STUDENT.name}</strong>
            <span>ID {STUDENT.id}</span>
          </div>
          <div className="nav-pills">
          {PAGES.map(page => (
            <button
              key={page.id}
              type="button"
              className="nav-pill"
              aria-current={page.id === pageId ? 'page' : undefined}
              onClick={() => openPage(page.id)}
            >
              {page.label}
            </button>
          ))}
          </div>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'}>
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
        </div>
      </nav>
      <main className="container page">
        {/* key={pageId} remounts the page, so each task starts fresh when opened. */}
        <Component key={pageId} onOpen={openPage} />
      </main>
      <footer className="site-footer">
        <div className="container">© 2026 {STUDENT.name} ({STUDENT.id}) · Web Programming · Week 13_2</div>
      </footer>
    </div>
  );
}
