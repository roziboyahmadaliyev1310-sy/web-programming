import { useMemo, useState } from 'react';
import RepoCard, { languageColor } from './components/RepoCard.jsx';
import { useGithubRepos } from './useGithubRepos.js';
import { STUDENT } from './student.js';

const EXAMPLES = ['octocat', 'gaearon', 'sindresorhus', 'roziboyahmadaliyev1310-sy'];
const ALL = 'all';
const NO_LANGUAGE = 'none';

// index.html sets data-theme before React loads, so the first paint already has the right colors.
function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-switching'); // fade colors only while switching
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#08130E' : '#FFFFFF');
    window.setTimeout(() => root.classList.remove('theme-switching'), 300);
    try { localStorage.setItem('theme', next); } catch { /* storage may be unavailable */ }
    setTheme(next);
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'}>
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  );
}

export default function App() {
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  // username is only set when the form is submitted, so typing does not fire a request per key.
  const [search, setSearch] = useState({ username: '', id: 0 });
  const [language, setLanguage] = useState(ALL);
  const { status, repos, error } = useGithubRepos(search.username, search.id);

  function runSearch(name) {
    const username = name.trim();
    if (!username) {
      setInputError('Enter a GitHub username to search.');
      return;
    }
    setInputError('');
    setInput(username);
    setLanguage(ALL);
    setSearch(prev => ({ username, id: prev.id + 1 }));
  }

  // Languages found in the results, most common first, for the filter dropdown.
  const languages = useMemo(() => {
    const counts = new Map();
    for (const repo of repos) {
      const key = repo.language ?? NO_LANGUAGE;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [repos]);

  const visibleRepos = language === ALL ? repos : repos.filter(repo => (repo.language ?? NO_LANGUAGE) === language);
  const owner = repos[0]?.owner;

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="topnav">
        <div className="container topnav-inner">
          <div className="owner">
            <strong>{STUDENT.name}</strong>
            <span>ID {STUDENT.id}</span>
          </div>
          <p className="topnav-title">Week 14 · GitHub Repository Explorer</p>
          <a className="home-link" href="../../index.html">← Course home</a>
          <ThemeToggle />
        </div>
      </header>

      <main className="container page" id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="page-title">
          <span className="badge">Week 14 · Practice challenge</span>
          <h1 id="page-title">GitHub Repository Explorer</h1>
          <p className="subtitle">Type a GitHub username to see their 10 most recently updated public repositories. Click a card to open the repository on GitHub.</p>

          <form className="search" onSubmit={e => { e.preventDefault(); runSearch(input); }} noValidate>
            <label className="label" htmlFor="username">GitHub username</label>
            <div className="search-row">
              <div className="search-field">
                <span className="search-at" aria-hidden="true">@</span>
                <input
                  id="username"
                  className="input"
                  type="text"
                  value={input}
                  onChange={e => { setInput(e.target.value); if (inputError) setInputError(''); }}
                  placeholder="octocat"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  aria-invalid={inputError ? 'true' : undefined}
                  aria-describedby={inputError ? 'username-error' : 'username-hint'}
                />
              </div>
              <button className="btn" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Searching…' : 'Search'}
              </button>
            </div>
            {inputError
              ? <p className="error" id="username-error" role="alert">{inputError}</p>
              : (
                <p className="hint" id="username-hint">
                  Try:{' '}
                  {EXAMPLES.map((name, index) => (
                    <span key={name}>
                      <button type="button" className="example" onClick={() => runSearch(name)}>{name}</button>
                      {index < EXAMPLES.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              )}
          </form>
        </section>

        <section className="results" aria-labelledby="results-title" aria-busy={status === 'loading'}>
          <h2 id="results-title" className="visually-hidden">Results</h2>

          {status === 'idle' && (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">⌕</span>
              <p>Search for a username to see their repositories here.</p>
            </div>
          )}

          {status === 'loading' && (
            <div className="loading" role="status">
              <span className="spinner" aria-hidden="true" />
              <p>Loading repositories for <strong>{search.username}</strong>…</p>
            </div>
          )}

          {status === 'error' && (
            <div className="error-state" role="alert">
              <span className="error-icon" aria-hidden="true">!</span>
              <div>
                <h3>{error.title}</h3>
                <p>{error.detail}</p>
              </div>
              <button type="button" className="btn ghost small" onClick={() => runSearch(search.username)}>Try again</button>
            </div>
          )}

          {status === 'success' && repos.length === 0 && (
            <div className="empty-state" role="status">
              <span className="empty-icon" aria-hidden="true">∅</span>
              <p><strong>{search.username}</strong> has no public repositories yet.</p>
            </div>
          )}

          {status === 'success' && repos.length > 0 && (
            <>
              <div className="results-bar">
                {owner && (
                  <a className="owner-chip" href={owner.html_url} target="_blank" rel="noopener noreferrer">
                    <img src={owner.avatar_url} alt="" width="36" height="36" />
                    <span><strong>{owner.login}</strong><small>View profile on GitHub ↗</small></span>
                  </a>
                )}
                <div className="filter">
                  <label className="label" htmlFor="language">Language</label>
                  <select id="language" className="select" value={language} onChange={e => setLanguage(e.target.value)}>
                    <option value={ALL}>All languages ({repos.length})</option>
                    {languages.map(([name, count]) => (
                      <option key={name} value={name}>{name === NO_LANGUAGE ? 'No language' : name} ({count})</option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="results-count" role="status">
                Showing {visibleRepos.length} of {repos.length} recently updated {repos.length === 1 ? 'repository' : 'repositories'}
                {language !== ALL && <> in <span className="lang-pill">{language !== NO_LANGUAGE && <span className="lang-dot" style={{ background: languageColor(language) }} aria-hidden="true" />}{language === NO_LANGUAGE ? 'no language' : language}</span></>}
              </p>

              <ul className="repo-grid">
                {visibleRepos.map(repo => <RepoCard key={repo.id} repo={repo} />)}
              </ul>
            </>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">© 2026 {STUDENT.name} ({STUDENT.id}) · Web Programming · Week 14 · Data from the GitHub REST API</div>
      </footer>
    </>
  );
}
