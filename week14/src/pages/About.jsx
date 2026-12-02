import { useFetch } from '../hooks/useFetch.js';
import { api, formatDate } from '../lib/github.js';
import { STUDENT } from '../lib/student.js';
import { ErrorBox, Loading } from '../components/StatusViews.jsx';

export default function About() {
  const { data: profile, loading, error, reload } = useFetch(api.profile());

  return (
    <>
      <section className="page-head">
        <span className="badge">Homework · About page</span>
        <h1>About me</h1>
        <p className="subtitle">My GitHub profile, fetched live from <code>api.github.com/users/…</code>.</p>
      </section>

      {loading && <Loading>Loading my GitHub profile…</Loading>}
      {error && <ErrorBox error={error} onRetry={reload} notFound="GitHub profile not found" />}

      {profile && (
        <section className="card profile-card" aria-label="GitHub profile">
          <img className="profile-avatar" src={profile.avatar_url} alt={`${profile.name || profile.login}'s GitHub avatar`} width="160" height="160" />
          <div className="profile-info">
            <div>
              <h2 className="profile-name">{STUDENT.name}</h2>
              <p className="profile-login">
                <a href={profile.html_url} target="_blank" rel="noopener noreferrer">@{profile.login}</a>
                {profile.name && profile.name !== profile.login && <span> · {profile.name}</span>}
              </p>
            </div>
            <p className={profile.bio ? 'profile-bio' : 'profile-bio empty'}>
              {profile.bio || 'No bio on GitHub yet. I am a Web Programming student building with HTML, CSS, JavaScript and React.'}
            </p>
            <dl className="profile-stats">
              <div><dt>Followers</dt><dd>{profile.followers.toLocaleString('en')}</dd></div>
              <div><dt>Following</dt><dd>{profile.following.toLocaleString('en')}</dd></div>
              <div><dt>Public repos</dt><dd>{profile.public_repos.toLocaleString('en')}</dd></div>
            </dl>
            <p className="hint">Student ID {STUDENT.id} · On GitHub since {formatDate(profile.created_at)}</p>
            <div className="btn-row">
              <a className="btn" href={profile.html_url} target="_blank" rel="noopener noreferrer">GitHub profile ↗</a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
