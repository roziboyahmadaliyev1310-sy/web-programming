import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <section className="page-head not-found">
      <span className="badge">404</span>
      <h1>Page not found</h1>
      <p className="subtitle">There is no page at <code>{pathname}</code>.</p>
      <div className="btn-row">
        <Link className="btn" to="/">Go home</Link>
        <Link className="btn ghost" to="/projects">See projects</Link>
      </div>
    </section>
  );
}
