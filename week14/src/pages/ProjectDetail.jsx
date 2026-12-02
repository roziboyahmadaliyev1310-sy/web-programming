import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch.js';
import { api, formatDate, formatDateTime, timeAgo } from '../lib/github.js';
import { LanguageLabel } from '../components/RepoCard.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/StatusViews.jsx';

function Stat({ label, value }) {
  return (
    <div className="stat">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function Commits({ name }) {
  const { data: commits, loading, error, reload } = useFetch(api.commits(name));
  if (loading) return <Loading>Loading the latest commits…</Loading>;
  if (error) return <ErrorBox error={error} onRetry={reload} notFound="Commits not found" />;
  if (!commits.length) return <EmptyState icon="∅">No commits yet.</EmptyState>;
  return (
    <ol className="commit-list">
      {commits.map(({ sha, html_url: url, commit, author }) => {
        const [title, ...rest] = commit.message.split('\n');
        const who = author?.login ?? commit.author?.name ?? 'Unknown author';
        return (
          <li key={sha} className="commit">
            {author?.avatar_url
              ? <img src={author.avatar_url} alt="" width="36" height="36" />
              : <span className="commit-avatar" aria-hidden="true">{who[0]}</span>}
            <div className="commit-body">
              <p className="commit-title">{title}</p>
              {rest.join('\n').trim() && <p className="commit-more">{rest.join(' ').trim().slice(0, 160)}</p>}
              <p className="commit-meta">
                <strong>{who}</strong> committed{' '}
                <time dateTime={commit.author?.date} title={formatDateTime(commit.author?.date)}>{timeAgo(commit.author?.date)}</time>
              </p>
            </div>
            <a className="commit-sha" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Commit ${sha.slice(0, 7)} on GitHub`}>{sha.slice(0, 7)}</a>
          </li>
        );
      })}
    </ol>
  );
}

export default function ProjectDetail() {
  const { name } = useParams();
  const { data: repo, loading, error, reload } = useFetch(api.repo(name));

  return (
    <>
      <Link className="back-link" to="/projects">← All projects</Link>

      {loading && <Loading>Loading <strong>{name}</strong>…</Loading>}
      {error && <ErrorBox error={error} onRetry={reload} notFound={`Project “${name}” was not found`} notFoundDetail="It may have been renamed, deleted or made private." />}

      {repo && (
        <>
          <section className="page-head detail-head">
            <span className="badge">Homework · /projects/{repo.name}</span>
            <h1 className="detail-title">{repo.name}</h1>
            <p className="subtitle">{repo.description || 'No description provided.'}</p>
            {repo.topics?.length > 0 && (
              <ul className="topics" aria-label="Topics">{repo.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            )}
            <div className="btn-row">
              <a className="btn" href={repo.html_url} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
              {repo.homepage && <a className="btn ghost" href={repo.homepage} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
            </div>
          </section>

          <section className="card" aria-labelledby="info-title">
            <h2 id="info-title" className="card-title">Repository info</h2>
            <dl className="stats">
              <Stat label="Language" value={<LanguageLabel language={repo.language} />} />
              <Stat label="Stars" value={`⭐ ${repo.stargazers_count.toLocaleString('en')}`} />
              <Stat label="Forks" value={repo.forks_count.toLocaleString('en')} />
              <Stat label="Watchers" value={repo.subscribers_count?.toLocaleString('en') ?? '—'} />
              <Stat label="Open issues" value={repo.open_issues_count.toLocaleString('en')} />
              <Stat label="Default branch" value={<code>{repo.default_branch}</code>} />
              <Stat label="Created" value={formatDate(repo.created_at)} />
              <Stat label="Last push" value={<time dateTime={repo.pushed_at} title={formatDateTime(repo.pushed_at)}>{timeAgo(repo.pushed_at)}</time>} />
              <Stat label="Size" value={`${(repo.size / 1024).toFixed(1)} MB`} />
              <Stat label="Visibility" value={repo.fork ? 'Public fork' : 'Public'} />
            </dl>
          </section>

          <section className="card" aria-labelledby="commits-title">
            <h2 id="commits-title" className="card-title">Last 3 commits</h2>
            <Commits name={repo.name} />
          </section>
        </>
      )}
    </>
  );
}
