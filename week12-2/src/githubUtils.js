export function randomSince() {
  return Math.floor(Math.random() * 100_000_000);
}

export async function fetchRandomUsername(signal) {
  const response = await fetch(`https://api.github.com/users?since=${randomSince()}&per_page=30`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) throw profileError(response);
  const users = await response.json();
  const candidates = users.filter(user => user.type === 'User');
  if (!candidates.length) throw new Error('No user accounts were returned. Please try again.');
  return candidates[Math.floor(Math.random() * candidates.length)].login;
}

export function profileError(response) {
  if (response.status === 404) return new Error('User not found. Check the username and try again.');
  if (response.status === 403 || response.status === 429) return new Error('GitHub API rate limit reached. Please wait before searching again.');
  return new Error(`GitHub returned ${response.status}. Please try again.`);
}

export function joinedDate(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    .format(new Date(date));
}
