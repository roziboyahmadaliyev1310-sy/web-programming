import { Link } from 'react-router-dom';
import { formatDateTime, timeAgo } from '../lib/github.js';
import { LanguageLabel } from './RepoCard.jsx';

// Portfolio card for one repo. Clicking the card opens /projects/:name; the GitHub and
// live demo links sit above the card's stretched link, because a link cannot contain another link.
export default function ProjectCard({ repo }) {
  return (
    <li>
      <article className="project-card">
        <div className="repo-top">
          <h3 className="repo-name">
            <Link className="stretched-link" to={`/projects/${encodeURIComponent(repo.name)}`}>{repo.name}</Link>
          </h3>
          {repo.fork && <span className="repo-tag">Fork</span>}
          <span className="repo-open" aria-hidden="true">→</span>
        </div>

        <p className={repo.description ? 'repo-description' : 'repo-description empty'}>
          {repo.description || 'No description provided.'}
        </p>

        {repo.topics?.length > 0 && (
          <ul className="topics" aria-label="Topics">
            {repo.topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
        )}

        <dl className="repo-meta">
          <div>
            <dt className="visually-hidden">Language</dt>
            <dd><span className="lang-badge"><LanguageLabel language={repo.language} /></span></dd>
          </div>
          <div>
            <dt className="visually-hidden">Stars</dt>
            <dd><span aria-hidden="true">⭐</span> {repo.stargazers_count.toLocaleString('en')}<span className="visually-hidden"> stars</span></dd>
          </div>
          <div>
            <dt className="visually-hidden">Forks</dt>
            <dd><span aria-hidden="true">⑂</span> {repo.forks_count.toLocaleString('en')}<span className="visually-hidden"> forks</span></dd>
          </div>
          <div>
            <dt className="visually-hidden">Last updated</dt>
            <dd><time dateTime={repo.updated_at} title={formatDateTime(repo.updated_at)}>Updated {timeAgo(repo.updated_at)}</time></dd>
          </div>
        </dl>

        <div className="project-links">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">GitHub ↗<span className="visually-hidden"> ({repo.name} source, opens in a new tab)</span></a>
          {repo.homepage
            ? <a href={repo.homepage} target="_blank" rel="noopener noreferrer">Live demo ↗<span className="visually-hidden"> ({repo.name}, opens in a new tab)</span></a>
            : <span className="muted">No live demo</span>}
        </div>
      </article>
    </li>
  );
}
