import { useState } from 'react';
// The code on the page is imported from the real project files, so it always matches GitHub.
import labServer from '../node-lab/server.js?raw';
import labData from '../node-lab/data.json';
import gradesSource from '../grade-calculator/grades.js?raw';
import sampleStudents from '../grade-calculator/students.json';
import pageServer from '../../server/server.js?raw';

const REPO = 'https://github.com/roziboyahmadaliyev1310-sy/web-programming';
const tree = folder => `${REPO}/tree/main/${folder}`;

function Code({ children, label }) {
  return (
    <figure className="code-figure">
      {label && <figcaption className="code-label">{label}</figcaption>}
      <pre className="code-block"><code>{children.trim()}</code></pre>
    </figure>
  );
}

function Terminal({ command, children, label = 'Output when I ran it' }) {
  return (
    <figure className="code-figure">
      <figcaption className="code-label">{label}</figcaption>
      <pre className="terminal"><code><span className="prompt">$ {command}</span>{'\n'}{children.trim()}</code></pre>
    </figure>
  );
}

// Header shared by the three projects: badge, title, summary and links.
function Project({ id, badge, title, summary, folder, children }) {
  return (
    <section className="card exercise project" id={id} aria-labelledby={`${id}-title`}>
      <div className="exercise-head">
        <span className="badge">{badge}</span>
        <h2 id={`${id}-title`} className="card-title">{title}</h2>
        <p className="exercise-question">{summary}</p>
        <div className="project-links-row">
          <a className="btn small" href={tree(folder)} target="_blank" rel="noreferrer">View code on GitHub ↗</a>
          <code className="folder-path">{folder}/</code>
        </div>
      </div>
      {children}
    </section>
  );
}

function RunSteps({ folder, steps }) {
  return <Code label="Run it on your computer">{[`git clone ${REPO}.git`, `cd web-programming/${folder}`, ...steps].join('\n')}</Code>;
}

/* ---------- Node.js server lab ---------- */
// The same routing rules as node-lab/server.js, run in the browser so the page can show them working.
// GitHub Pages cannot run Node, so the real server only runs with npm start.
function labRoute(method, pathname, dataMissing) {
  const text = (status, body) => ({ status, type: 'text/plain; charset=utf-8', body });
  const json = (status, data) => ({ status, type: 'application/json; charset=utf-8', body: JSON.stringify(data) });
  if (method === 'GET' && pathname === '/') return text(200, 'Welcome');
  if (method === 'GET' && pathname === '/time') return json(200, { time: new Date().toISOString() });
  if (method === 'GET' && pathname === '/data') {
    return dataMissing ? json(500, { error: 'Could not read data.json' }) : json(200, labData);
  }
  return text(404, 'Not Found');
}

const STATUS_TEXT = { 200: 'OK', 404: 'Not Found', 500: 'Internal Server Error' };

function RouteTester() {
  const [method, setMethod] = useState('GET');
  const [path, setPath] = useState('/');
  const [dataMissing, setDataMissing] = useState(false);
  const [result, setResult] = useState(null);

  function send(nextPath = path) {
    let pathname = nextPath.trim() || '/';
    if (!pathname.startsWith('/')) pathname = '/' + pathname;
    // Like new URL(req.url) in server.js: ignore ?query and #hash.
    pathname = new URL(pathname, 'http://localhost:3000').pathname;
    setPath(nextPath);
    setResult({ method, pathname, ...labRoute(method, pathname, dataMissing) });
  }

  return (
    <div className="demo">
      <p className="hint">Send a request to the lab's routes. This uses the same rules as <code>server.js</code>, running in your browser.</p>
      <div className="btn-row">
        {['/', '/time', '/data', '/other'].map(p => (
          <button key={p} type="button" className="filter-pill" aria-pressed={result?.pathname === p && method === 'GET'} onClick={() => { setMethod('GET'); setPath(p); setResult({ method: 'GET', pathname: p, ...labRoute('GET', p, dataMissing) }); }}>GET {p}</button>
        ))}
      </div>
      <form className="route-form" onSubmit={e => { e.preventDefault(); send(); }}>
        <label className="visually-hidden" htmlFor="lab-method">Method</label>
        <select id="lab-method" className="select" value={method} onChange={e => setMethod(e.target.value)}>
          <option>GET</option><option>POST</option><option>DELETE</option>
        </select>
        <label className="visually-hidden" htmlFor="lab-path">Path</label>
        <input id="lab-path" className="input mono" value={path} onChange={e => setPath(e.target.value)} placeholder="/time" />
        <button type="submit" className="btn small">Send</button>
      </form>
      <label className="switch">
        <input type="checkbox" checked={dataMissing} onChange={e => { setDataMissing(e.target.checked); setResult(null); }} />
        <span>Pretend <code>data.json</code> is missing</span>
      </label>
      {result && (
        <pre className="terminal response" aria-live="polite"><code>
          <span className="prompt">$ curl -i{result.method !== 'GET' ? ` -X ${result.method}` : ''} http://localhost:3000{result.pathname}</span>{'\n'}
          <span className={result.status < 400 ? 'status-ok' : 'status-bad'}>HTTP/1.1 {result.status} {STATUS_TEXT[result.status]}</span>{'\n'}
          {`Content-Type: ${result.type}\n\n${result.body}`}
        </code></pre>
      )}
    </div>
  );
}

/* ---------- Grade calculator ---------- */
// Same rules as grade-calculator/grades.js.
function average(scores) {
  const sum = scores.reduce((total, score) => total + score, 0);
  return Math.round((sum / scores.length) * 10) / 10;
}
function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}
function calculate(text) {
  const students = JSON.parse(text);
  if (!Array.isArray(students)) throw new Error('students.json must contain an array of students');
  students.forEach((student, index) => {
    const valid = student && typeof student.name === 'string' && Array.isArray(student.scores) && student.scores.length > 0
      && student.scores.every(score => typeof score === 'number' && score >= 0 && score <= 100);
    if (!valid) throw new Error(`Student #${index + 1} needs a "name" and "scores" (numbers from 0 to 100)`);
  });
  return students.map(s => {
    const avg = average(s.scores);
    return { name: s.name, scores: s.scores, average: avg, grade: letterGrade(avg) };
  });
}

const SAMPLE = JSON.stringify(sampleStudents, null, 2)
  .replace(/\[\n\s+(\d+),\n\s+(\d+),\n\s+(\d+)\n\s+\]/g, '[$1, $2, $3]'); // keep each score list on one line

function GradeDemo() {
  const [text, setText] = useState(SAMPLE);
  const [output, setOutput] = useState(() => ({ results: calculate(SAMPLE) }));

  function run() {
    try {
      setOutput({ results: calculate(text) });
    } catch (err) {
      setOutput({ error: err instanceof SyntaxError ? `students.json is not valid JSON (${err.message})` : err.message });
    }
  }

  const results = output.results;
  const classAverage = results?.length ? average(results.map(r => r.average)) : null;

  return (
    <div className="demo">
      <p className="hint">Edit <code>students.json</code> (change a score, add a student), then run the calculator.</p>
      <label className="visually-hidden" htmlFor="students-json">students.json</label>
      <textarea id="students-json" className="input mono code-input" rows={9} spellCheck={false} value={text} onChange={e => setText(e.target.value)} />
      <div className="btn-row">
        <button type="button" className="btn small" onClick={run}>node grades.js</button>
        <button type="button" className="btn ghost small" onClick={() => { setText(SAMPLE); setOutput({ results: calculate(SAMPLE) }); }}>Reset</button>
      </div>
      {output.error && <p className="demo-status bad" role="alert">Error: {output.error}</p>}
      {results && (
        <div aria-live="polite" className="grade-output">
          <div className="table-scroll">
            <table className="grade-table">
              <thead><tr><th>#</th><th>Name</th><th>Scores</th><th>Average</th><th>Grade</th></tr></thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i}><td>{i + 1}</td><td>{r.name}</td><td>{r.scores.join(', ')}</td><td>{r.average.toFixed(1)}</td><td><span className={`grade grade-${r.grade}`}>{r.grade}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          {classAverage !== null && <p className="hint">Class average: <strong>{classAverage.toFixed(1)} ({letterGrade(classAverage)})</strong> · Saved {results.length} results to grades.json</p>}
          <details className="answer">
            <summary>grades.json</summary>
            <pre className="code-block"><code>{JSON.stringify(results, null, 2)}</code></pre>
          </details>
        </div>
      )}
    </div>
  );
}

/* ---------- Personal page server ---------- */
const PAGE_SERVER_RESULTS = [
  ['/', '200', 'text/html', 'My homepage (index.html)'],
  ['/personal-page.css', '200', 'text/css', 'The stylesheet'],
  ['/assets/personal-page.js', '200', 'text/javascript', 'The React bundle'],
  ['/group%20project/', '200', 'text/html', '%20 becomes a space'],
  ['/week14', '301', '', 'Redirects to /week14/'],
  ['/nope', '404', 'text/html', 'The site’s own 404.html'],
  ['/server/.env', '404', 'text/html', 'Private: never sent'],
  ['/.git/config', '404', 'text/html', 'Private: never sent'],
  ['/node_modules/vite/package.json', '404', 'text/html', 'Private: never sent'],
  ['/%E0%A4%A', '400', 'text/plain', 'Broken URL'],
  ['POST /', '405', 'text/plain', 'Only GET and HEAD'],
];

export default function NodeProjects() {
  return (
    <>
      <div className="part-heading" id="node-projects">
        <span className="badge">Node.js projects</span>
        <h2>Server lab, practice challenge and my page server</h2>
        <p className="subtitle">These run with Node.js on a computer, so GitHub Pages can’t host them. Each one has its code on GitHub, the real output from when I ran it, and a demo you can try here. To run one yourself, download the Week 14_2 folder from my course homepage (or clone the repo) and use the steps under each project.</p>
      </div>

      <Project
        id="node-lab"
        badge="Lab · Node.js server"
        title="Node.js server lab"
        summary="A server built with only Node’s http module: GET / returns Welcome, GET /time returns the time as JSON, GET /data returns 3 students from data.json (500 if it can’t be read), and anything else is a 404. The port comes from .env through dotenv."
        folder="week14_2/node-lab"
      >
        <div className="exercise-grid">
          <div className="code-stack">
            <Code label="node-lab/server.js">{labServer}</Code>
            <Terminal command="npm start">{`
> lab@1.0.0 start
> node server.js

◇ injected env (1) from .env
Server running at http://localhost:3000
`}</Terminal>
            <div className="table-scroll">
              <table className="grade-table">
                <caption className="code-label">curl results when I ran it</caption>
                <thead><tr><th>Request</th><th>Status</th><th>Content-Type</th></tr></thead>
                <tbody>
                  <tr><td><code>GET /</code></td><td className="ok">200</td><td>text/plain</td></tr>
                  <tr><td><code>GET /time</code></td><td className="ok">200</td><td>application/json</td></tr>
                  <tr><td><code>GET /data</code></td><td className="ok">200</td><td>application/json</td></tr>
                  <tr><td><code>GET /other</code></td><td className="bad">404</td><td>text/plain</td></tr>
                  <tr><td><code>GET /data</code>, file missing</td><td className="bad">500</td><td>application/json</td></tr>
                </tbody>
              </table>
            </div>
            <RunSteps folder="week14_2/node-lab" steps={['npm install', 'echo "PORT=3000" > .env', 'npm start', '', '# in a second terminal', 'curl -i http://localhost:3000/time']} />
          </div>
          <div className="exercise-demo">
            <h3 className="mini-title">Try the routes</h3>
            <RouteTester />
          </div>
        </div>
      </Project>

      <Project
        id="grade-calculator"
        badge="Practice Challenge"
        title="Student Grade Calculator CLI"
        summary="node grades.js reads 5 students from students.json, calculates each average, assigns A (90+), B (80+), C (70+), D (60+) or F, writes the results to grades.json and prints a table."
        folder="week14_2/grade-calculator"
      >
        <div className="exercise-grid">
          <div className="code-stack">
            <Code label="grade-calculator/grades.js">{gradesSource}</Code>
            <Terminal command="node grades.js">{`
Student Grade Report

┌───┬────────┬────────────┬─────────┬───────┐
│ # │ Name   │ Scores     │ Average │ Grade │
├───┼────────┼────────────┼─────────┼───────┤
│ 1 │ 김민준 │ 85, 92, 78 │    85.0 │ B     │
│ 2 │ 이서연 │ 95, 88, 97 │    93.3 │ A     │
│ 3 │ 박지훈 │ 72, 68, 75 │    71.7 │ C     │
│ 4 │ 최유나 │ 60, 65, 58 │    61.0 │ D     │
│ 5 │ 정하은 │ 55, 48, 62 │    55.0 │ F     │
└───┴────────┴────────────┴─────────┴───────┘

Class average: 73.2 (C)
Saved 5 results to grades.json
`}</Terminal>
            <p className="hint">In a terminal each Korean letter is two columns wide, so the script counts them as 2 to keep the table lined up. A browser font may draw them a little differently.</p>
            <RunSteps folder="week14_2/grade-calculator" steps={['node grades.js']} />
          </div>
          <div className="exercise-demo">
            <h3 className="mini-title">Try it live</h3>
            <GradeDemo />
          </div>
        </div>
      </Project>

      <Project
        id="personal-server"
        badge="Personal page · Node.js"
        title="Personal page server"
        summary="A server for my course homepage and every week’s pages, using what I learned in the lab: http, fs, path and dotenv. It sends each file with the right Content-Type, shows a folder’s index.html, and never sends private files like .env, .git or node_modules."
        folder="server"
      >
        <div className="exercise-grid">
          <div className="code-stack">
            <Code label="server/server.js">{pageServer}</Code>
          </div>
          <div className="code-stack">
            <div className="table-scroll">
              <table className="grade-table">
                <caption className="code-label">curl results when I ran it</caption>
                <thead><tr><th>Request</th><th>Status</th><th>What happened</th></tr></thead>
                <tbody>
                  {PAGE_SERVER_RESULTS.map(([req, status, type, note]) => (
                    <tr key={req}>
                      <td><code>{req}</code></td>
                      <td className={status < 300 ? 'ok' : status < 400 ? '' : 'bad'}>{status}</td>
                      <td>{note}{type && <span className="muted"> · {type}</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="hint">I also opened the homepage through this server in Chrome: all 21 week and project cards (every card at the time) loaded with every file they request.</p>
            <RunSteps folder="server" steps={['npm install', 'echo "PORT=3000" > .env', 'npm start', '', '# then open http://localhost:3000']} />
          </div>
        </div>
      </Project>
    </>
  );
}
