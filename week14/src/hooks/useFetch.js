import { useCallback, useEffect, useState } from 'react';

// Successful responses are kept for this browser tab, so moving between pages
// does not spend GitHub's 60-requests-an-hour limit on data we already have.
const cache = new Map();

export class FetchError extends Error {
  constructor(status, message, rateLimitReset = null) {
    super(message);
    this.name = 'FetchError';
    this.status = status;
    this.rateLimitReset = rateLimitReset; // Date when the GitHub limit resets, if it was hit
  }
}

async function toFetchError(response) {
  let message = '';
  try { message = (await response.json()).message ?? ''; } catch { /* body was not JSON */ }
  const limited = response.headers.get('x-ratelimit-remaining') === '0' && (response.status === 403 || response.status === 429);
  const reset = Number(response.headers.get('x-ratelimit-reset'));
  return new FetchError(limited ? 429 : response.status, message || response.statusText, limited && reset ? new Date(reset * 1000) : null);
}

/**
 * useFetch(url) → { data, loading, error, reload }
 * Pass null as the url to wait (nothing is fetched until there is a url).
 */
export function useFetch(url) {
  const [state, setState] = useState({ url: null, data: null, error: null });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!url || cache.has(url)) return undefined;

    // Abort the request if the url changes or the component unmounts first,
    // so a slow, older response can never overwrite a newer one.
    const controller = new AbortController();
    fetch(url, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(async (response) => {
        if (!response.ok) throw await toFetchError(response);
        return response.json();
      })
      .then((data) => {
        cache.set(url, data);
        setState({ url, data, error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ url, data: null, error: error instanceof FetchError ? error : new FetchError(0, 'Network error') });
      });
    return () => controller.abort();
  }, [url, reloadCount]);

  const reload = useCallback(() => {
    cache.delete(url);
    setState({ url: null, data: null, error: null });
    setReloadCount((count) => count + 1);
  }, [url]);

  // Work out what to show for the current url during this render.
  if (!url) return { data: null, loading: false, error: null, reload };
  if (cache.has(url)) return { data: cache.get(url), loading: false, error: null, reload };
  if (state.url === url && state.error) return { data: null, loading: false, error: state.error, reload };
  return { data: null, loading: true, error: null, reload };
}
