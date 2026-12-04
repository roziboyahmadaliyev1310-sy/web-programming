import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch.js';
import { GITHUB_USER, api } from '../lib/github.js';
import { STUDENT } from '../lib/student.js';
import ProjectCard from '../components/ProjectCard.jsx';
import { ErrorBox, Loading } from '../components/StatusViews.jsx';

export default function Home() {
  // Same urls as the Projects and About pages, so those pages open instantly from the cache.
  const profile = useFetch(api.profile());
  const repos = useFetch(api.repos());
  const latest = repos.data?.slice(0, 3) ?? [];

  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <span className="badge">Week 14 · GitHub-powered portfolio</span>
        <div className="hero-person">
          {profile.data
            ? <img className="hero-avatar" src={profile.data.avatar_url} alt="" width="88" height="88" />
            : <span className="hero-avatar placeholder" aria-hidden="true">{STUDENT.name[0]}</span>}
          <div>
            <h1 id="page-title">{STUDENT.name}</h1>
            <p className="hero-line">
              <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">@{GITHUB_USER}</a>
              {profile.data && <> · {profile.data.followers} followers · {profile.data.public_repos} repos</>}
            </p>
          </div>
        </div>
        <p className="subtitle">Everything on this site is loaded live from the GitHub API with a reusable <code>useFetch</code> hook and React Router.</p>
        <div className="btn-row">
          <Link className="btn" to="/projects">See my projects</Link>
          <Link className="btn ghost" to="/about">About me</Link>
        </div>
      </section>

      <section aria-labelledby="latest-title" className="results">
        <div className="section-head">
          <h2 id="latest-title">Recently updated</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        {repos.loading && <Loading>Loading my latest projects…</Loading>}
        {repos.error && <ErrorBox error={repos.error} onRetry={repos.reload} notFound="GitHub account not found" />}
        {latest.length > 0 && (
          <ul className="repo-grid">
            {latest.map(repo => <ProjectCard key={repo.id} repo={repo} />)}
          </ul>
        )}
      </section>

      <section className="card practice-card" aria-labelledby="exercises-title">
        <div>
          <span className="badge">Week 14 · Practice exercises</span>
          <h2 id="exercises-title" className="card-title">Exercises 1–4</h2>
          <p className="subtitle">Async effects, fetching post #1 on mount, JSON.parse vs res.json(), and checking status and content-type, each with a live demo.</p>
        </div>
        <Link className="btn ghost" to="/exercises">Open the exercises →</Link>
      </section>

      <section className="card practice-card" aria-labelledby="practice-title">
        <div>
          <span className="badge">Week 14 · Practice challenge</span>
          <h2 id="practice-title" className="card-title">GitHub Repository Explorer</h2>
          <p className="subtitle">Search any GitHub username to see their 10 most recently updated repositories, with a loading spinner, 404 handling and a language filter.</p>
        </div>
        <Link className="btn ghost" to="/explorer">Open the explorer →</Link>
      </section>
    </>
  );
}
