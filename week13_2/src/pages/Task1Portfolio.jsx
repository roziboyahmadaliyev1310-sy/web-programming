import { useState } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import BrowserFrame from '../components/BrowserFrame.jsx';
import Card from '../components/Card.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import ConsoleLog from '../components/ConsoleLog.jsx';
import Hero from '../components/Hero.jsx';
import Field, { a11yProps } from '../components/Field.jsx';
import { STUDENT } from '../data/student.js';
import { useConsoleLog } from '../hooks.js';

// My real coursework, used as the portfolio's project list.
const PROJECTS = [
  { id: 'book-search', title: 'Book Search', week: 'Week 7 & 10', tags: ['JavaScript', 'API'], summary: 'Searches the Open Library catalog by title, author or keyword, with loading and empty states.', details: 'Uses fetch with async/await, builds result cards from JSON, and handles network errors. Deployed on GitHub Pages in Week 10.' },
  { id: 'api-atlas', title: 'API Atlas (Group Project)', week: 'Group Project', tags: ['API', 'JavaScript'], summary: 'A travel discovery and planning tool built by our team from several public APIs.', details: 'Combines weather, country and map data into one trip planner. I worked on the shared layout and API helpers.' },
  { id: 'shopping-cart', title: 'Product Catalog & Cart', week: 'Week 12', tags: ['React'], summary: 'A product catalog with a shopping cart: add, remove and change quantities.', details: 'Practised lifting state up, event handlers and derived totals in React.' },
  { id: 'effects-lab', title: 'React Effects Lab', week: 'Week 12_2', tags: ['React', 'API'], summary: 'useEffect lessons: fetching users, a GitHub finder, a weather dashboard and cleanup patterns.', details: 'Covers dependency arrays, cleanup functions and aborting requests to avoid race conditions.' },
  { id: 'forms-lab', title: 'React Forms', week: 'Week 13_1', tags: ['React'], summary: 'Controlled forms with live validation, a multi-step registration and a profile editor.', details: 'One handler with computed keys, validation objects and accessible error messages.' },
  { id: 'a11y-audit', title: 'Accessibility Audit', week: 'Week 9', tags: ['Accessibility'], summary: 'A Lighthouse accessibility audit of our pages, with fixes and before/after screenshots.', details: 'Fixed contrast, labels, heading order and alt text, then re-ran Lighthouse to confirm.' },
];
const TAGS = ['All', 'React', 'JavaScript', 'API', 'Accessibility'];

/* ---------- Layout: shared header + footer, the current page renders in <Outlet /> ---------- */
function Layout() {
  return (
    <div className="mini-site">
      <header className="mini-header">
        <Link to="/" className="mini-logo">RA<span>.</span></Link>
        <nav className="mini-nav" aria-label="Portfolio">
          {/* NavLink gets the "active" class on the current page. "end" keeps Home from matching every path. */}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <div className="mini-main">
        <Outlet />
      </div>
      <footer className="mini-footer">© 2026 {STUDENT.name}</footer>
    </div>
  );
}

function Home() {
  return (
    <section className="mini-page">
      <p className="mini-kicker">Hello, I'm</p>
      <h2 className="mini-title">{STUDENT.name}</h2>
      <p>A web programming student who builds accessible, interactive pages with HTML, CSS, JavaScript and React.</p>
      <div className="btn-row">
        <Link className="btn small" to="/projects">See my projects</Link>
        <Link className="btn small ghost" to="/contact">Contact me</Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="mini-page">
      <h2 className="mini-title">About me</h2>
      <p>I'm a first-year Computer Engineering student (ID {STUDENT.id}). This semester I went from semantic HTML to React apps with state, effects, forms and routing.</p>
      <ul className="tags" aria-label="Skills">
        {['HTML', 'CSS', 'JavaScript', 'React', 'React Router', 'Accessibility', 'Git'].map(skill => <li key={skill} className="tag static">{skill}</li>)}
      </ul>
    </section>
  );
}

/* ---------- Projects: the filter lives in the URL (?tag=React) via useSearchParams ---------- */
function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tag = searchParams.get('tag') || 'All';
  const visible = tag === 'All' ? PROJECTS : PROJECTS.filter(project => project.tags.includes(tag));

  return (
    <section className="mini-page">
      <h2 className="mini-title">Projects</h2>
      <div className="choice-row" role="group" aria-label="Filter projects">
        {TAGS.map(item => (
          <button key={item} type="button" className="chip" aria-pressed={tag === item} onClick={() => setSearchParams(item === 'All' ? {} : { tag: item })}>{item}</button>
        ))}
      </div>
      <ul className="project-list">
        {visible.map(project => (
          <li key={project.id}>
            <Link to={`/projects/${project.id}`} className="project-link">
              <strong>{project.title}</strong>
              <span>{project.summary}</span>
              <small>{project.week} · {project.tags.join(', ')}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Project detail: /projects/:id ---------- */
function ProjectDetail() {
  const { id } = useParams();          // reads ":id" from the URL
  const navigate = useNavigate();
  const index = PROJECTS.findIndex(project => project.id === id);
  const project = PROJECTS[index];

  if (!project) {
    return (
      <section className="mini-page">
        <h2 className="mini-title">Project not found</h2>
        <p>There is no project with the id "{id}".</p>
        <Link className="btn small" to="/projects">All projects</Link>
      </section>
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return (
    <section className="mini-page">
      {/* navigate(-1) goes back one step in history, keeping any ?tag= filter. */}
      <button type="button" className="btn small ghost" style={{ justifySelf: 'start' }} onClick={() => navigate(-1)}>← Back</button>
      <p className="mini-kicker">{project.week}</p>
      <h2 className="mini-title">{project.title}</h2>
      <p>{project.summary}</p>
      <p>{project.details}</p>
      <ul className="tags">{project.tags.map(tagName => <li key={tagName} className="tag static">{tagName}</li>)}</ul>
      <p className="hint">URL param: <code>id = "{id}"</code> · <Link to={`/projects/${next.id}`}>Next: {next.title} →</Link></p>
    </section>
  );
}

/* ---------- Contact: a controlled form ---------- */
const EMPTY = { name: '', email: '', message: '' };
function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentTo, setSentTo] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSentTo(form.name);
    setForm(EMPTY);
  }

  return (
    <section className="mini-page">
      <h2 className="mini-title">Contact</h2>
      {sentTo && <p className="alert success" role="status">Thanks, {sentTo}! This is a demo, so nothing was sent.</p>}
      <form className="form" noValidate onSubmit={handleSubmit}>
        <div className="row-2">
          <Field id="pf-name" label="Name" required error={errors.name}><input className="input" name="name" value={form.name} onChange={handleChange} {...a11yProps('pf-name', errors.name)} /></Field>
          <Field id="pf-email" label="Email" required error={errors.email}><input className="input" name="email" type="email" value={form.email} onChange={handleChange} {...a11yProps('pf-email', errors.email)} /></Field>
        </div>
        <Field id="pf-message" label="Message" required error={errors.message}><textarea className="textarea" name="message" value={form.message} onChange={handleChange} {...a11yProps('pf-message', errors.message)} /></Field>
        <div className="btn-row"><button type="submit" className="btn small">Send message</button></div>
      </form>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="mini-page">
      <p className="mini-kicker">404</p>
      <h2 className="mini-title">This page doesn't exist</h2>
      <Link className="btn small" to="/">Go home</Link>
    </section>
  );
}

const SOURCE = `
<BrowserRouter>
  <Routes>
    {/* Layout route: header + footer stay, pages swap in <Outlet /> */}
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="projects" element={<Projects />} />
      <Route path="projects/:id" element={<ProjectDetail />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
</BrowserRouter>

// Projects.jsx: the filter lives in the URL
const [searchParams, setSearchParams] = useSearchParams();
const tag = searchParams.get('tag') || 'All';

// ProjectDetail.jsx
const { id } = useParams();
const navigate = useNavigate();
<button onClick={() => navigate(-1)}>← Back</button>`;

const QUICK_LINKS = ['/', '/about', '/projects?tag=React', '/projects/book-search', '/contact', '/does-not-exist'];

export default function Task1Portfolio() {
  const { entries, log, clear } = useConsoleLog('Portfolio ready. Click around inside the demo browser.');
  const [start, setStart] = useState({ path: '/', key: 0 });

  return (
    <>
      <Hero badge="Homework & Challenge · Slide 28/39" title="Task 1: 4-Page Portfolio Router App" subtitle="Nested Layout + Outlet, NavLink, useSearchParams, useParams, useNavigate(-1), a controlled Contact form and a 404 route" />

      <Card title="Live portfolio" description="This runs inside its own router, so the address bar below is the demo's URL. Use the links, the filters and the ← → buttons.">
        <div className="btn-row" style={{ marginBottom: 12 }}>
          <span className="hint">Open at:</span>
          {QUICK_LINKS.map(path => (
            <button key={path} type="button" className="chip" onClick={() => setStart(prev => ({ path, key: prev.key + 1 }))}>{path}</button>
          ))}
        </div>
        <BrowserFrame label="Portfolio demo" initialPath={start.path} frameKey={start.key} onNavigate={message => log(`Router ${message}`)}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:id" element={<ProjectDetail />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserFrame>
      </Card>

      <div className="grid-2">
        <Card title="Route setup" description="The same structure a real Vite + React Router portfolio uses.">
          <CodeBlock code={SOURCE} />
        </Card>
        <ConsoleLog entries={entries} onClear={clear} />
      </div>
    </>
  );
}
