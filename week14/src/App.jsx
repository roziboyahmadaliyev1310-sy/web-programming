import { useEffect } from 'react';
import { HashRouter, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import About from './pages/About.jsx';
import Explorer from './pages/Explorer.jsx';
import Exercises from './pages/Exercises.jsx';
import NotFound from './pages/NotFound.jsx';
import { STUDENT } from './lib/student.js';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/exercises', label: 'Exercises 1–4' },
  { to: '/explorer', label: 'Repo Explorer' },
];

function Layout() {
  const { pathname } = useLocation();
  // Start each page at the top, like a normal page load.
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <>
      {/* With HashRouter a plain href="#main" would be read as a route, so move focus by hand. */}
      <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to main content</a>
      <header className="topnav">
        <div className="container topnav-inner">
          <div className="owner">
            <strong>{STUDENT.name}</strong>
            <span>ID {STUDENT.id}</span>
          </div>
          <nav className="nav-pills" aria-label="Week 14 pages">
            {NAV.map(item => (
              <NavLink key={item.to} to={item.to} end={item.end} className="nav-pill">{item.label}</NavLink>
            ))}
          </nav>
          <a className="home-link" href="../../index.html">← Course home</a>
          <ThemeToggle />
        </div>
      </header>
      <main className="container page" id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">© 2026 {STUDENT.name} ({STUDENT.id}) · Web Programming · Week 14 · Data from the GitHub REST API</div>
      </footer>
    </>
  );
}

// HashRouter keeps routes after the # (for example #/projects/weather-forecast),
// so refreshing any page still works on GitHub Pages, which has no server-side routing.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="exercises" element={<Exercises />} />
          <Route path="explorer" element={<Explorer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
