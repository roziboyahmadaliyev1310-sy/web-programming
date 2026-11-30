import { useEffect, useRef, useState } from 'react';
import { COURSES, TOPICS } from '../data/courses.js';

const TOPIC_KEY = 'ruziboy-learning-space-topic';
const REPOSITORY = 'roziboyahmadaliyev1310-sy/web-programming';

function DownloadIcon() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5v8m0 0 3-3m-3 3-3-3M2.5 10.5v3h11v-3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

// Reusable card: everything it shows comes in through props.
export function CourseCard({ folder, href, name, detail, topic, kicker }) {
  const linkClass = ['course-link', topic === 'react' && 'week11-link', topic === 'project' && 'group-project-link'].filter(Boolean).join(' ');
  return <div className="course-card">
    <a className={linkClass} href={href}>
      {kicker && <span className="project-kicker">{kicker}</span>}
      <span className="week-name">{name}</span>
      <span className="week-detail">{detail}</span>
    </a>
    {/* folder-downloads.js handles these clicks through event delegation. */}
    <button className="download-button" type="button" data-folder={folder} aria-label={`Download ${name} as a ZIP file`} title={`Download ${name}`}><DownloadIcon /></button>
  </div>;
}

function TopicFilter({ topics, selected, counts, onSelect }) {
  return <div className="topic-filter" role="group" aria-label="Filter by topic">
    {topics.map(topic => <button key={topic.id} type="button" className="topic-chip" aria-pressed={selected === topic.id} onClick={() => onSelect(topic.id)}>
      {topic.label} <span className="topic-count">{counts[topic.id]}</span>
    </button>)}
  </div>;
}

function loadTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_KEY);
    if (TOPICS.some(topic => topic.id === saved)) return saved;
  } catch { /* Storage may be unavailable. */ }
  return 'all';
}

// Fetches when the repository last changed; the cleanup aborts the request if the component unmounts.
function useLastUpdated(repository) {
  const [state, setState] = useState({ status: 'loading', date: null });
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${repository}`, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(response => {
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
        return response.json();
      })
      .then(data => setState({ status: 'ready', date: new Date(data.pushed_at) }))
      .catch(error => { if (error.name !== 'AbortError') setState({ status: 'error', date: null }); });
    return () => controller.abort();
  }, [repository]);
  return state;
}

export function CourseExplorer() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState(loadTopic);
  const searchInput = useRef(null);
  const lastUpdated = useLastUpdated(REPOSITORY);

  // Remember the chosen topic between visits.
  useEffect(() => {
    try { localStorage.setItem(TOPIC_KEY, topic); } catch { /* Storage may be unavailable. */ }
  }, [topic]);

  // Press "/" anywhere to jump to the search box; the listener is removed on cleanup.
  useEffect(() => {
    function focusSearch(event) {
      if (event.key !== '/' || event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      event.preventDefault();
      searchInput.current?.focus();
    }
    document.addEventListener('keydown', focusSearch);
    return () => document.removeEventListener('keydown', focusSearch);
  }, []);

  const searchText = query.trim().toLowerCase();
  const matchesSearch = course => !searchText || `${course.name} ${course.detail}`.toLowerCase().includes(searchText);

  // Derived values: computed from state on each render instead of stored in state.
  const searchMatches = COURSES.filter(matchesSearch);
  const counts = Object.fromEntries(TOPICS.map(({ id }) => [
    id,
    searchMatches.filter(course => id === 'all' || course.topic === id).length,
  ]));
  const visibleCourses = COURSES.filter(course => (topic === 'all' || course.topic === topic) && matchesSearch(course));

  return <>
    <div className="section-heading">
      <div>
        <h2>Explore my work</h2>
        <p>Choose a week or project to take a look.</p>
      </div>
      <p className="last-updated" aria-live="polite">
        {lastUpdated.status === 'loading' && 'Checking GitHub…'}
        {lastUpdated.status === 'ready' && `Last updated ${lastUpdated.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`}
      </p>
    </div>

    <div className="course-tools">
      <label className="course-search">
        <span className="visually-hidden">Search weeks and projects</span>
        <input ref={searchInput} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search weeks, e.g. forms or fetch  ( / )" />
      </label>
      <TopicFilter topics={TOPICS} selected={topic} counts={counts} onSelect={setTopic} />
    </div>
    <p className="course-results" role="status">{visibleCourses.length} of {COURSES.length} shown</p>

    <nav aria-label="Course weeks">
      {visibleCourses.map(course => <CourseCard key={course.folder} {...course} />)}
    </nav>
    {visibleCourses.length === 0 && <div className="course-empty">
      <p>Nothing matches “{query.trim()}”{topic !== 'all' && ` in ${TOPICS.find(item => item.id === topic).label}`}.</p>
      <button type="button" className="profile-edit-button" onClick={() => { setQuery(''); setTopic('all'); }}>Show all weeks</button>
    </div>}
  </>;
}
