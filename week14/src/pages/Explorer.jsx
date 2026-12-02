import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { GITHUB_USER, NO_LANGUAGE, api, countLanguages } from '../lib/github.js';
import RepoCard, { LanguageLabel } from '../components/RepoCard.jsx';
import LanguageFilter, { ALL } from '../components/LanguageFilter.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/StatusViews.jsx';

const EXAMPLES = ['octocat', 'gaearon', 'sindresorhus', GITHUB_USER];

export default function Explorer() {
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  // username is only set when the form is submitted, so typing does not fire a request per key.
  const [username, setUsername] = useState('');
  const [language, setLanguage] = useState(ALL);
  const { data: repos, loading, error, reload } = useFetch(username ? api.repos(username, 10) : null);

  function runSearch(name) {
    const next = name.trim();
    if (!next) {
      setInputError('Enter a GitHub username to search.');
      return;
    }
    setInputError('');
    setInput(next);
    setLanguage(ALL);
    setUsername(next);
  }

  const languages = useMemo(() => countLanguages(repos ?? []), [repos]);
  const visible = (repos ?? []).filter(repo => language === ALL || (repo.language ?? NO_LANGUAGE) === language);
  const owner = repos?.[0]?.owner;

  return (
    <>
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
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Searching…' : 'Search'}</button>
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

      <section className="results" aria-label="Results" aria-busy={loading}>
        {!username && <EmptyState>Search for a username to see their repositories here.</EmptyState>}
        {loading && <Loading>Loading repositories for <strong>{username}</strong>…</Loading>}
        {error && <ErrorBox error={error} onRetry={reload} notFound={`User “${username}” was not found`} notFoundDetail="Check the spelling of the GitHub username and try again." />}
        {repos && repos.length === 0 && <EmptyState icon="∅"><strong>{username}</strong> has no public repositories yet.</EmptyState>}

        {repos && repos.length > 0 && (
          <>
            <div className="results-bar">
              {owner && (
                <a className="owner-chip" href={owner.html_url} target="_blank" rel="noopener noreferrer">
                  <img src={owner.avatar_url} alt="" width="36" height="36" />
                  <span><strong>{owner.login}</strong><small>View profile on GitHub ↗</small></span>
                </a>
              )}
              <LanguageFilter id="explorer-language" languages={languages} total={repos.length} value={language} onChange={setLanguage} />
            </div>
            <p className="results-count" role="status">
              Showing {visible.length} of {repos.length} recently updated {repos.length === 1 ? 'repository' : 'repositories'}
              {language !== ALL && <> in <span className="lang-pill">{language === NO_LANGUAGE ? 'no language' : <LanguageLabel language={language} />}</span></>}
            </p>
            <ul className="repo-grid">
              {visible.map(repo => <RepoCard key={repo.id} repo={repo} />)}
            </ul>
          </>
        )}
      </section>
    </>
  );
}
