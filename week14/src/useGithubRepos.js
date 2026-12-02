import { useEffect, useState } from 'react';

// Fetches a user's 10 most recently updated public repositories.
// status is one of: 'idle' | 'loading' | 'success' | 'error'.
export function useGithubRepos(username, searchId) {
  const [state, setState] = useState({ status: 'idle', repos: [], error: null });

  useEffect(() => {
    if (!username) return undefined;

    // Cancel this request if the user searches again before it finishes,
    // so an older, slower response can never replace a newer one.
    const controller = new AbortController();
    setState({ status: 'loading', repos: [], error: null });

    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated`;

    fetch(url, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(async (response) => {
        if (!response.ok) throw await describeError(response, username);
        return response.json();
      })
      .then((repos) => setState({ status: 'success', repos, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        const message = error.title
          ? error
          : { title: 'Could not reach GitHub', detail: 'Check your internet connection and try again.' };
        setState({ status: 'error', repos: [], error: message });
      });

    return () => controller.abort();
  }, [username, searchId]);

  return state;
}

async function describeError(response, username) {
  if (response.status === 404) {
    return { title: `User “${username}” was not found`, detail: 'Check the spelling of the GitHub username and try again.' };
  }
  const remaining = response.headers.get('x-ratelimit-remaining');
  if ((response.status === 403 || response.status === 429) && remaining === '0') {
    const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
    const at = reset ? new Date(reset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'later';
    return { title: 'GitHub rate limit reached', detail: `GitHub allows 60 searches an hour without signing in. Try again after ${at}.` };
  }
  let apiMessage = '';
  try { apiMessage = (await response.json()).message ?? ''; } catch { /* body was not JSON */ }
  return { title: `GitHub returned an error (${response.status})`, detail: apiMessage || 'Please try again in a moment.' };
}
