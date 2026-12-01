import { useState } from 'react';
import Hub from './pages/Hub.jsx';
import Task1ProfileEditor from './pages/Task1ProfileEditor.jsx';
import Task2Wizard from './pages/Task2Wizard.jsx';
import Task3StudyGuide from './pages/Task3StudyGuide.jsx';
import Task4Feedback from './pages/Task4Feedback.jsx';
import Task5Lab from './pages/Task5Lab.jsx';
import Task6Quiz from './pages/Task6Quiz.jsx';

// Every page in one list: the nav bar and the page switch both read from it.
const PAGES = [
  { id: 'hub', label: 'Week 13 Hub', Component: Hub },
  { id: 'task1', label: 'Task 1: Profile Editor (HW)', Component: Task1ProfileEditor },
  { id: 'task2', label: 'Task 2: Multi-Step Wizard', Component: Task2Wizard },
  { id: 'task3', label: 'Task 3: Study Guide (1-3)', Component: Task3StudyGuide },
  { id: 'task4', label: 'Task 4: Feedback Form', Component: Task4Feedback },
  { id: 'task5', label: 'Task 5: Forms Lab (01-11)', Component: Task5Lab },
  { id: 'task6', label: 'Task 6: Sprint Quiz', Component: Task6Quiz },
];

export default function App() {
  // Simple state-based routing: the current page id lives in state.
  const [pageId, setPageId] = useState('hub');
  const { Component } = PAGES.find(page => page.id === pageId);

  function openPage(id) {
    setPageId(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="app">
      <nav className="topnav" aria-label="Week 13 pages">
        <div className="container">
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
      </nav>
      <main className="container page">
        {/* key={pageId} remounts the page, so each task starts fresh when opened. */}
        <Component key={pageId} onOpen={openPage} />
      </main>
    </div>
  );
}
