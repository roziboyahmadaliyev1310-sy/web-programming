import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { GITHUB_USER, NO_LANGUAGE, api, countLanguages } from '../lib/github.js';
import RepoCard, { LanguageLabel } from '../components/RepoCard.jsx';
import LanguageFilter, { ALL } from '../components/LanguageFilter.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/StatusViews.jsx';

export default function Projects() {
  const { data: repos, loading, error, reload } = useFetch(api.repos());
  const [language, setLanguage] = useState(ALL);

  const languages = useMemo(() => countLanguages(repos ?? []), [repos]);
  // useState + filter: only the repos in the chosen language are shown.
  const visible = (repos ?? []).filter(repo => language === ALL || (repo.language ?? NO_LANGUAGE) === language);

  return (
    <>
      <section className="page-head">
        <span className="badge">Homework · Projects page</span>
        <h1>Projects</h1>
        <p className="subtitle">My public repositories, loaded live from the GitHub API for <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">@{GITHUB_USER}</a>. Pick a language to filter, or open a project for its details and latest commits.</p>
      </section>

      {loading && <Loading>Loading my repositories…</Loading>}
      {error && <ErrorBox error={error} onRetry={reload} notFound="GitHub account not found" />}
      {repos && repos.length === 0 && <EmptyState icon="∅">No public repositories yet.</EmptyState>}

      {repos && repos.length > 0 && (
        <section className="results" aria-label="Repositories">
          <div className="results-bar">
            <p className="results-count" role="status">
              Showing {visible.length} of {repos.length} {repos.length === 1 ? 'repository' : 'repositories'}
              {language !== ALL && <> in <span className="lang-pill">{language === NO_LANGUAGE ? 'no language' : <LanguageLabel language={language} />}</span></>}
            </p>
            <LanguageFilter id="projects-language" languages={languages} total={repos.length} value={language} onChange={setLanguage} />
          </div>
          <ul className="repo-grid">
            {visible.map(repo => <RepoCard key={repo.id} repo={repo} to={`/projects/${encodeURIComponent(repo.name)}`} />)}
          </ul>
        </section>
      )}
    </>
  );
}
