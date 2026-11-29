import { useEffect, useState } from 'react';
import SourceCode from './SourceCode.jsx';
import { useAbortableRequest } from '../useAbortableRequest.js';
import { fetchRandomUsername, joinedDate, profileError } from '../githubUtils.js';
import componentSource from './GitHubFinder.jsx?raw';
import randomSource from '../githubUtils.js?raw';
import abortSource from '../useAbortableRequest.js?raw';

const presets = [
  { login: 'octocat', label: 'octocat' },
  { login: 'torvalds', label: 'torvalds' },
  { login: 'gaearon', label: 'gaearon' },
  { login: 'roziboyahmadaliyev1310-sy', label: 'Mine' },
];

export default function GitHubFinder() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [recent, setRecent] = useState(() => {
    try { return JSON.parse(localStorage.getItem('week12-2-github-recent') || '[]').slice(0, 5); }
    catch { return []; }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const makeController = useAbortableRequest();

  useEffect(() => {
    try { localStorage.setItem('week12-2-github-recent', JSON.stringify(recent)); }
    catch { /* Recent search storage is optional. */ }
  }, [recent]);

  async function fetchProfile(login) {
    const controller = makeController();
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(login)}`, {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) throw profileError(response);
      const result = await response.json();
      setProfile(result);
      setUsername(result.login);
      setRecent(current => [result.login, ...current.filter(value => value.toLowerCase() !== result.login.toLowerCase())].slice(0, 5));
    } catch (requestError) {
      if (requestError.name === 'AbortError') return;
      setProfile(null);
      setError(requestError.message || 'Could not load this GitHub profile.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  async function search(event) {
    event.preventDefault();
    if (username.trim()) await fetchProfile(username.trim());
  }

  async function randomAccount() {
    const controller = makeController();
    setLoading(true);
    setError('');
    try {
      const login = await fetchRandomUsername(controller.signal);
      if (controller.signal.aborted) return;
      await fetchProfile(login);
    } catch (requestError) {
      if (requestError.name === 'AbortError') return;
      setError(requestError.message || 'Could not choose a random account.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  useEffect(() => { fetchProfile('roziboyahmadaliyev1310-sy'); }, []); // Show the student's GitHub profile when this tab first mounts.

  const files = [
    { label: 'GitHubFinder.jsx', source: componentSource },
    { label: 'Random User Logic', source: randomSource },
    { label: 'AbortController Pattern', source: abortSource },
  ];

  return (
    <div className="task-stack">
      <section className="panel">
        <div className="panel-heading"><div><p className="kicker">GITHUB PROFILE FINDER</p><h2>Find a developer</h2></div><span className="eyebrow-pill">GitHub REST API</span></div>
        <form className="search-row" onSubmit={search}>
          <label className="sr-only" htmlFor="github-username">GitHub username</label>
          <input id="github-username" value={username} onChange={event => setUsername(event.target.value)} placeholder="Enter a GitHub username" autoComplete="off" />
          <button className="button primary" type="submit" disabled={loading}>Search Profile</button>
          <button className="button" type="button" onClick={randomAccount} disabled={loading}>Random Account</button>
        </form>
        <div className="preset-row"><span className="secondary">Try a preset</span>{presets.map(preset => <button className="chip" key={preset.login} type="button" onClick={() => { setUsername(preset.login); fetchProfile(preset.login); }}>{preset.label}</button>)}</div>
        {recent.length > 0 && <div className="preset-row"><span className="secondary">Recent</span>{recent.map(login => <button className="chip" key={login} type="button" onClick={() => { setUsername(login); fetchProfile(login); }}>{login}</button>)}</div>}
        {loading && <p className="message" role="status">Loading profile…</p>}
        {error && <p className="message error" role="alert">{error}</p>}
        {profile && <ProfileCard profile={profile} />}
      </section>
      <SourceCode files={files} />
    </div>
  );
}

function ProfileCard({ profile }) {
  const details = [
    ['Repositories', profile.public_repos], ['Followers', profile.followers],
    ['Following', profile.following], ['Gists', profile.public_gists],
    ['Company', profile.company], ['Location', profile.location],
    ['Website', profile.blog], ['Joined', joinedDate(profile.created_at)],
  ];
  return (
    <article className="profile-card">
      <img className="avatar" src={profile.avatar_url} alt={`${profile.login} avatar`} />
      <div className="profile-main"><div className="profile-title"><div><h3>{profile.name || profile.login}</h3><a href={profile.html_url} target="_blank" rel="noreferrer">@{profile.login} ↗</a></div><span className="eyebrow-pill">{profile.type}</span></div>
        <p className="profile-bio">{profile.bio || 'This profile has no bio.'}</p>
        <dl className="profile-facts">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{label === 'Website' && value ? <a href={value.startsWith('http') ? value : `https://${value}`} target="_blank" rel="noreferrer">{value}</a> : value || 'Not provided'}</dd></div>)}</dl>
      </div>
    </article>
  );
}
