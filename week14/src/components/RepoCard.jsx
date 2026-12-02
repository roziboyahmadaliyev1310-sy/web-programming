// Colors GitHub uses for common languages; anything else gets a stable color from its name.
const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#663399', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600', Go: '#00ADD8', Rust: '#dea584',
  Ruby: '#701516', PHP: '#4F5D95', Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Shell: '#89e051',
  Vue: '#41b883', SCSS: '#c6538c', 'Jupyter Notebook': '#DA5B0B', Lua: '#000080', Scala: '#c22d40',
};

export function languageColor(language) {
  if (LANGUAGE_COLORS[language]) return LANGUAGE_COLORS[language];
  let hash = 0;
  for (const char of language) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return `hsl(${hash} 55% 50%)`;
}

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const UNITS = [
  ['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60],
];

function timeAgo(isoDate) {
  const seconds = (new Date(isoDate).getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}

const fullDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' });

export default function RepoCard({ repo }) {
  return (
    <li>
      <a className="repo-card" href={repo.html_url} target="_blank" rel="noopener noreferrer">
        <div className="repo-top">
          <h3 className="repo-name">{repo.name}</h3>
          {repo.fork && <span className="repo-tag">Fork</span>}
          {repo.archived && <span className="repo-tag">Archived</span>}
          <span className="repo-open" aria-hidden="true">↗</span>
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
            <dd>
              {repo.language ? (
                <><span className="lang-dot" style={{ background: languageColor(repo.language) }} aria-hidden="true" />{repo.language}</>
              ) : (
                <span className="muted">No language</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="visually-hidden">Last updated</dt>
            <dd><time dateTime={repo.updated_at} title={fullDate.format(new Date(repo.updated_at))}>Updated {timeAgo(repo.updated_at)}</time></dd>
          </div>
        </dl>
        <span className="visually-hidden"> (opens on GitHub in a new tab)</span>
      </a>
    </li>
  );
}
