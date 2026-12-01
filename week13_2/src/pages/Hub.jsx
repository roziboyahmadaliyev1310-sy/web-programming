import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import { STUDENT } from '../data/student.js';

// Hub cards are data; the grid maps over them. Each button changes the #/hash, so no reload.
const TASKS = [
  {
    to: '/task1',
    badge: 'Homework & Challenge · Slide 28/39',
    title: 'Task 1: 4-Page Portfolio Router App',
    description: 'My portfolio as a single page app inside a demo browser: a shared Layout with NavLink + Outlet, filterable projects with useSearchParams, dynamic /projects/:id with useNavigate(-1), a controlled Contact form, and a * 404 route.',
    highlight: true,
  },
  {
    to: '/task2',
    badge: 'Video Lecture · Slide 13 Challenge',
    title: 'Task 2: Course Catalog Router App',
    description: 'Routes for /, /courses (5 courses), /courses/:id with useParams, /about and a * 404 catch-all, with an active NavLink header.',
  },
  {
    to: '/task3',
    badge: 'Study Guide · Exercises 1–4',
    title: 'Task 3: Study Guide Exercises (1–4)',
    description: 'Link vs <a href> and lost state, nested params with useParams, navigate("/success", { replace: true }) with a live history stack, and nested layouts with <Outlet />.',
  },
  {
    to: '/task4',
    badge: 'Live Demos & Source · 01–07',
    title: 'Task 4: React Router Interactive Lab',
    description: 'Seven core patterns running live next to their source: setup & 404, Link vs NavLink, useParams, useNavigate, nested Outlet, useSearchParams and a ProtectedRoute auth guard.',
  },
  {
    to: '/task5',
    badge: 'Sprint Quiz & Mastery',
    title: 'Task 5: Friday Sprint Quiz & Concepts',
    description: 'A 12-question React Router sprint quiz plus 7 lecture concept quizzes, with instant scoring and an explanation for every answer.',
  },
];

export default function Hub() {
  return (
    <>
      <Hero
        badge="Week 13_2 · Friday · Study Hub"
        title="Week 13_2: React Router & Navigation"
        subtitle="Single Page Applications · BrowserRouter, Routes, NavLink, Outlet, useParams & useNavigate"
      >
        <p className="byline">By <strong>{STUDENT.name}</strong> · Student ID <strong>{STUDENT.id}</strong></p>
      </Hero>
      <div className="grid-3">
        {TASKS.map((task, index) => (
          <Card key={task.to} as="article" className="task-card" highlight={task.highlight} badge={task.badge} title={task.title}>
            <p>{task.description}</p>
            <a className="btn" style={{ alignSelf: 'flex-start' }} href={`#${task.to}`}>Open Task {index + 1} ↗</a>
          </Card>
        ))}
      </div>
    </>
  );
}
