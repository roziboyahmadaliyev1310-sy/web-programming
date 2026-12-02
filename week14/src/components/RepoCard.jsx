import { Link } from 'react-router-dom';
import { formatDateTime, languageColor, timeAgo } from '../lib/github.js';

export function LanguageLabel({ language }) {
  if (!language) return <span className="muted">No language</span>;
  return <><span className="lang-dot" style={{ background: languageColor(language) }} aria-hidden="true" />{language}</>;
}

// One repository. With `to` it links to a page in this app; without it, it opens the repo on GitHub.
export default function RepoCard({ repo, to }) {
  const body = (
    <>
      <div className="repo-top">
        <h3 className="repo-name">{repo.name}</h3>
        {repo.fork && <span className="repo-tag">Fork</span>}
        {repo.archived && <span className="repo-tag">Archived</span>}
        <span className="repo-open" aria-hidden="true">{to ? '→' : '↗'}</span>
      </div>
      <p className={repo.description ? 'repo-description' : 'repo-description empty'}>
        {repo.description || 'No description provided.'}
      </p>
      <dl className="repo-meta">
        <div>
          <dt className="visually-hidden">Stars</dt>
          <dd><span aria-hidden="true">⭐</span> {repo.stargazers_count.toLocaleString('en')}<span className="visually-hidden"> stars</span></dd>
        </div>
        <div>
          <dt className="visually-hidden">Language</dt>
          <dd><LanguageLabel language={repo.language} /></dd>
        </div>
        <div>
          <dt className="visually-hidden">Last updated</dt>
          <dd><time dateTime={repo.updated_at} title={formatDateTime(repo.updated_at)}>Updated {timeAgo(repo.updated_at)}</time></dd>
        </div>
      </dl>
    </>
  );

  return (
    <li>
      {to ? (
        <Link className="repo-card" to={to}>{body}</Link>
      ) : (
        <a className="repo-card" href={repo.html_url} target="_blank" rel="noopener noreferrer">
          {body}
          <span className="visually-hidden"> (opens on GitHub in a new tab)</span>
        </a>
      )}
    </li>
  );
}
