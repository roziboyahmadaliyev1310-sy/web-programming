// The GitHub account the portfolio pages show.
export const GITHUB_USER = 'roziboyahmadaliyev1310-sy';

const API = 'https://api.github.com';
const user = (name) => encodeURIComponent(name);

export const api = {
  profile: (name = GITHUB_USER) => `${API}/users/${user(name)}`,
  repos: (name = GITHUB_USER, count = 100) => `${API}/users/${user(name)}/repos?per_page=${count}&sort=updated`,
  repo: (repo, name = GITHUB_USER) => `${API}/repos/${user(name)}/${encodeURIComponent(repo)}`,
  commits: (repo, name = GITHUB_USER) => `${API}/repos/${user(name)}/${encodeURIComponent(repo)}/commits?per_page=3`,
};

// Turns a FetchError from useFetch into a title and a sentence people can act on.
export function describeError(error, { notFound = 'Not found', notFoundDetail = 'Check the name and try again.' } = {}) {
  if (!error) return null;
  if (error.status === 404) return { title: notFound, detail: notFoundDetail };
  if (error.status === 409) return { title: 'This repository is empty', detail: 'It has no commits yet.' };
  if (error.status === 429) {
    const at = error.rateLimitReset ? error.rateLimitReset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'a little while';
    return { title: 'GitHub rate limit reached', detail: `GitHub allows 60 requests an hour without signing in. Try again after ${at}.` };
  }
  if (error.status === 0) return { title: 'Could not reach GitHub', detail: 'Check your internet connection and try again.' };
  return { title: `GitHub returned an error (${error.status})`, detail: error.message || 'Please try again in a moment.' };
}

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
const UNITS = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];

export function timeAgo(isoDate) {
  const seconds = (new Date(isoDate).getTime() - Date.now()) / 1000;
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit);
  }
  return 'just now';
}

const dateTime = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' });
const dateOnly = new Intl.DateTimeFormat('en', { dateStyle: 'long' });
export const formatDateTime = (iso) => dateTime.format(new Date(iso));
export const formatDate = (iso) => dateOnly.format(new Date(iso));

// Languages in a list of repos, most common first: [['JavaScript', 4], ['Python', 3], ...].
export const NO_LANGUAGE = 'none';
export function countLanguages(repos) {
  const counts = new Map();
  for (const repo of repos) {
    const key = repo.language ?? NO_LANGUAGE;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
