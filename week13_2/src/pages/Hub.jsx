import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import { STUDENT } from '../data/student.js';

// Hub cards are data; the grid maps over them and renders one Card per task.
const TASKS = [
  {
    id: 'task1',
    badge: 'Official Homework · Slide 37',
    title: 'Task 1: Student Profile Editor',
    description: 'Full controlled profile form with 10-digit student ID validation, major select, year radios, live 200-char bio counter, useRef photo upload preview, interactive skill tags, and live Profile Preview card.',
  },
  {
    id: 'task2',
    badge: 'Code Challenge · Slide 29',
    title: 'Task 2: Multi-Step Registration Wizard',
    description: '3-step wizard (Personal Info, Account Setup, Preferences & Review) with derived per-step validation, persistent state across steps, accessible ARIA links, and submit payload log.',
    highlight: true,
  },
  {
    id: 'task3',
    badge: 'Study Guide · Exercises 1–3',
    title: 'Task 3: Study Guide Practice Exercises',
    description: '200-character live bio counter, contact form with field-level validation & reset, and 6-skill checkbox picker with max-3 warning.',
  },
  {
    id: 'task4',
    badge: 'Video Lecture · Slide 13 Challenge',
    title: 'Task 4: Course Feedback Form',
    description: 'Name, student ID format validation, star rating radios, multi-select topic checkboxes, 300-char comments counter, and a disabled-when-empty submit guard.',
  },
  {
    id: 'task5',
    badge: 'Live Demos & Source · 01–11',
    title: 'Task 5: React Forms Interactive Lab',
    description: 'All lecture demos running live with source code.',
  },
  {
    id: 'task6',
    badge: 'Sprint Quiz & Mastery',
    title: 'Task 6: Monday Sprint Quiz & Slide Quizzes',
    description: 'Complete 12-question official Week 13 Monday Sprint Quiz plus all 8 lecture slide conceptual quizzes with instant scoring and detailed explanations.',
  },
];

export default function Hub({ onOpen }) {
  return (
    <>
      <Hero
        badge="Week 13_2 · Study Hub"
        title="Week 13_2: React Forms & Controlled Components"
        subtitle="Controlled Inputs · Computed Keys · Validation · useRef & File Upload · Accessibility"
      >
        <p className="byline">By <strong>{STUDENT.name}</strong> · Student ID <strong>{STUDENT.id}</strong></p>
      </Hero>
      <div className="grid-3">
        {TASKS.map((task, index) => (
          <Card key={task.id} as="article" className="task-card" highlight={task.highlight} badge={task.badge} title={task.title}>
            <p>{task.description}</p>
            <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={() => onOpen(task.id)}>
              Open Task {index + 1} ↗
            </button>
          </Card>
        ))}
      </div>
    </>
  );
}
