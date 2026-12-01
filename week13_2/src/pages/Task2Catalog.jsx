import { useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import BrowserFrame from '../components/BrowserFrame.jsx';
import Card from '../components/Card.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import ConsoleLog from '../components/ConsoleLog.jsx';
import Hero from '../components/Hero.jsx';
import { useConsoleLog } from '../hooks.js';

const COURSES = [
  { id: 'web101', code: 'WEB 101', title: 'HTML & Semantic Structure', instructor: 'Prof. Kim', credits: 3, level: 'Beginner', description: 'Build accessible page structure with semantic elements, lists, links, images and forms.' },
  { id: 'web102', code: 'WEB 102', title: 'CSS Layout & Design', instructor: 'Prof. Lee', credits: 3, level: 'Beginner', description: 'Box model, Flexbox, Grid, responsive design and CSS variables.' },
  { id: 'js201', code: 'JS 201', title: 'JavaScript & the DOM', instructor: 'Prof. Park', credits: 3, level: 'Intermediate', description: 'Selecting elements, events, fetch and async/await.' },
  { id: 'react301', code: 'REACT 301', title: 'React Fundamentals', instructor: 'Prof. Choi', credits: 4, level: 'Intermediate', description: 'Components, props, state, effects and controlled forms.' },
  { id: 'react302', code: 'REACT 302', title: 'React Router & SPAs', instructor: 'Prof. Choi', credits: 3, level: 'Advanced', description: 'Routes, nested layouts, URL params, programmatic navigation and protected routes.' },
];

// Header with NavLinks. className can be a function: React Router passes { isActive }.
function Header() {
  const linkClass = ({ isActive }) => (isActive ? 'catalog-link active' : 'catalog-link');
  return (
    <header className="mini-header">
      <Link to="/" className="mini-logo">CourseHub<span>.</span></Link>
      <nav className="mini-nav" aria-label="Catalog">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/courses" className={linkClass}>Courses</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </nav>
    </header>
  );
}

function Home() {
  return (
    <section className="mini-page">
      <h2 className="mini-title">Welcome to CourseHub</h2>
      <p>Browse {COURSES.length} web programming courses, from HTML basics to React Router.</p>
      <Link className="btn small" to="/courses" style={{ justifySelf: 'start' }}>Browse courses →</Link>
    </section>
  );
}

function CourseList() {
  return (
    <section className="mini-page">
      <h2 className="mini-title">All courses ({COURSES.length})</h2>
      <ul className="project-list">
        {COURSES.map(course => (
          <li key={course.id}>
            {/* The id goes into the URL; CourseDetail reads it back with useParams. */}
            <Link to={`/courses/${course.id}`} className="project-link">
              <strong>{course.code} · {course.title}</strong>
              <span>{course.description}</span>
              <small>{course.level} · {course.credits} credits</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CourseDetail() {
  const { id } = useParams(); // "/courses/react302" → id = "react302"
  const course = COURSES.find(item => item.id === id);
  if (!course) {
    return (
      <section className="mini-page">
        <h2 className="mini-title">Course not found</h2>
        <p>No course has the id "{id}".</p>
        <Link className="btn small" to="/courses" style={{ justifySelf: 'start' }}>Back to courses</Link>
      </section>
    );
  }
  return (
    <section className="mini-page">
      <Link to="/courses">← All courses</Link>
      <p className="mini-kicker">{course.code}</p>
      <h2 className="mini-title">{course.title}</h2>
      <p>{course.description}</p>
      <dl className="summary">
        <dt>Instructor</dt><dd>{course.instructor}</dd>
        <dt>Credits</dt><dd>{course.credits}</dd>
        <dt>Level</dt><dd>{course.level}</dd>
        <dt>URL param</dt><dd><code>id = "{id}"</code></dd>
      </dl>
    </section>
  );
}

function About() {
  return (
    <section className="mini-page">
      <h2 className="mini-title">About</h2>
      <p>CourseHub is a practice app for the Week 13 video lecture challenge: five routes, dynamic details and an active navigation header.</p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="mini-page">
      <p className="mini-kicker">404</p>
      <h2 className="mini-title">Page not found</h2>
      <Link className="btn small" to="/" style={{ justifySelf: 'start' }}>Go home</Link>
    </section>
  );
}

const SOURCE = `
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Active link styling: className receives { isActive }
<NavLink
  to="/courses"
  className={({ isActive }) => isActive ? 'active' : ''}
>Courses</NavLink>

function CourseDetail() {
  const { id } = useParams();
  const course = COURSES.find(c => c.id === id);
  if (!course) return <p>Course not found</p>;
  return <h2>{course.title}</h2>;
}`;

export default function Task2Catalog() {
  const { entries, log, clear } = useConsoleLog('Catalog ready. Every route change is logged here.');
  const [start, setStart] = useState({ path: '/', key: 0 });

  return (
    <>
      <Hero badge="Video Lecture · Slide 13 Challenge" title="Task 2: Course Catalog Router App" subtitle="5 courses · dynamic /courses/:id details · active NavLink · * 404 catch-all" />
      <Card title="Live catalog" description="Try a course, the About page, or a URL that does not exist.">
        <div className="btn-row" style={{ marginBottom: 12 }}>
          <span className="hint">Open at:</span>
          {['/', '/courses', '/courses/react302', '/courses/xyz', '/about', '/teachers'].map(path => (
            <button key={path} type="button" className="chip" onClick={() => setStart(prev => ({ path, key: prev.key + 1 }))}>{path}</button>
          ))}
        </div>
        <BrowserFrame label="Course catalog demo" initialPath={start.path} frameKey={start.key} onNavigate={message => log(`Router ${message}`)}>
          <div className="mini-site">
            <Header />
            <div className="mini-main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<CourseList />} />
                <Route path="/courses/:id" element={<CourseDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </BrowserFrame>
      </Card>
      <div className="grid-2">
        <Card title="Key pattern source"><CodeBlock code={SOURCE} /></Card>
        <ConsoleLog entries={entries} onClear={clear} />
      </div>
    </>
  );
}
