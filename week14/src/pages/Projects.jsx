import { useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { GITHUB_USER, NO_LANGUAGE, api, countLanguages, languageColor } from '../lib/github.js';
import ProjectCard from '../components/ProjectCard.jsx';
import { EmptyState, ErrorBox, Loading } from '../components/StatusViews.jsx';

const ALL = 'all';
// The filter buttons the challenge asks for, followed by any other language my repos use.
const BASE_FILTERS = ['JavaScript', 'CSS', 'Python'];

export default function Projects() {
  // Code Challenge step 1: /users/{USERNAME}/repos?sort=updated&per_page=10
  const { data: repos, loading, error, reload } = useFetch(api.repos());
  // Step 3: language filter with useState + .filter on the repos array.
  const [language, setLanguage] = useState(ALL);

  const counts = new Map(countLanguages(repos ?? []));
  const filters = [...BASE_FILTERS, ...[...counts.keys()].filter(name => !BASE_FILTERS.includes(name))];
  const visible = (repos ?? []).filter(repo => language === ALL || (repo.language ?? NO_LANGUAGE) === language);

  return (
    <>
      <section className="page-head">
        <span className="badge">Homework · Projects page</span>
        <h1>Projects</h1>
        <p className="subtitle">My 10 most recently updated repositories, loaded live from the GitHub API for <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">@{GITHUB_USER}</a>. Filter by language, or open a project for its details and latest commits.</p>
      </section>

      {loading && <Loading>Loading my repositories…</Loading>}
      {error && <ErrorBox error={error} onRetry={reload} notFound="GitHub account not found" />}
      {repos && repos.length === 0 && <EmptyState icon="∅">No public repositories yet.</EmptyState>}

      {repos && repos.length > 0 && (
        <section className="results" aria-label="Repositories">
          <div className="filter-bar" role="group" aria-label="Filter by language">
            <button type="button" className="filter-pill" aria-pressed={language === ALL} onClick={() => setLanguage(ALL)}>
              Show all <span className="filter-count">{repos.length}</span>
            </button>
            {filters.map(name => (
              <button key={name} type="button" className="filter-pill" aria-pressed={language === name} onClick={() => setLanguage(name)}>
                {name === NO_LANGUAGE
                  ? 'No language'
                  : <><span className="lang-dot" style={{ background: languageColor(name) }} aria-hidden="true" />{name}</>}
                <span className="filter-count">{counts.get(name) ?? 0}</span>
              </button>
            ))}
          </div>

          <p className="results-count" role="status">
            Showing {visible.length} of {repos.length} {repos.length === 1 ? 'repository' : 'repositories'}
            {language !== ALL && <> in <strong>{language === NO_LANGUAGE ? 'no language' : language}</strong></>}
          </p>

          {visible.length > 0
            ? <ul className="repo-grid">{visible.map(repo => <ProjectCard key={repo.id} repo={repo} />)}</ul>
            : <EmptyState icon="∅">None of my 10 most recent repositories use {language}.</EmptyState>}
        </section>
      )}
    </>
  );
}
