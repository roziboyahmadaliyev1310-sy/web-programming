import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './components/ThemeToggle.jsx';
import NodeProjects from './NodeProjects.jsx';
// The code blocks show the real scripts in node/, so the page and the files never disagree.
import ex1Source from '../node/ex1-read-file.js?raw';
import ex2Math from '../node/ex2/math-exports.js?raw';
import ex2Broken from '../node/ex2/broken-exports.js?raw';
import ex2Module from '../node/ex2/module-exports.js?raw';
import ex2Main from '../node/ex2/main.js?raw';
import ex3Source from '../node/ex3-list-files.js?raw';

const STUDENT = { name: 'Ruziboy Akhmadaliev', id: '202539434' };
const NAV = [
  ['#exercise-1', 'Exercises 1–4'],
  ['#node-lab', 'Server lab'],
  ['#grade-calculator', 'Grade calculator'],
  ['#personal-server', 'Page server'],
];

function Code({ children, label }) {
  return (
    <figure className="code-figure">
      {label && <figcaption className="code-label">{label}</figcaption>}
      <pre className="code-block"><code>{children.trim()}</code></pre>
    </figure>
  );
}

// Output copied from running the scripts with Node v22 in week14_2/node.
function Terminal({ command, children }) {
  return (
    <figure className="code-figure">
      <figcaption className="code-label">Output when I ran it</figcaption>
      <pre className="terminal"><code><span className="prompt">$ {command}</span>{'\n'}{children.trim()}</code></pre>
    </figure>
  );
}

function Exercise({ number, title, question, answer, code, children }) {
  return (
    <section className="card exercise" aria-labelledby={`ex${number}-title`} id={`exercise-${number}`}>
      <div className="exercise-head">
        <span className="badge">Exercise {number}</span>
        <h2 id={`ex${number}-title`} className="card-title">{title}</h2>
        <p className="exercise-question">{question}</p>
      </div>
      <details className="answer">
        <summary>Show answer</summary>
        <div className="answer-body">{answer}</div>
      </details>
      <div className="exercise-grid">
        <div className="exercise-code">
          <h3 className="mini-title">Code</h3>
          <div className="code-stack">{code}</div>
        </div>
        <div className="exercise-demo">
          <h3 className="mini-title">Try it live</h3>
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Exercise 1: blocking vs non-blocking ---------- */
// The browser has one event loop like Node, so a busy wait freezes the ticker
// the same way readFileSync freezes a Node server.
const WAIT_MS = 1500;

function BlockingDemo() {
  const [ticks, setTicks] = useState(0);
  const ticksRef = useRef(0);
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState([]);

  useEffect(() => {
    const id = setInterval(() => { ticksRef.current += 1; setTicks(ticksRef.current); }, 100);
    return () => clearInterval(id);
  }, []);

  function addLog(entry) {
    setLog(prev => [{ id: Date.now() + entry.kind, ...entry }, ...prev].slice(0, 4));
  }

  function runSync() {
    const before = ticksRef.current;
    const end = Date.now() + WAIT_MS;
    while (Date.now() < end) { /* "reading the file": nothing else can run */ }
    addLog({ kind: 'sync', ticks: ticksRef.current - before });
  }

  async function runAsync() {
    setBusy(true);
    const before = ticksRef.current;
    await new Promise(resolve => setTimeout(resolve, WAIT_MS)); // "reading the file" without blocking
    addLog({ kind: 'async', ticks: ticksRef.current - before });
    setBusy(false);
  }

  return (
    <div className="demo">
      <p className="hint">The counter adds 1 every 100 ms, like a server answering other requests. Each button “reads a file” for 1.5 seconds.</p>
      <div className="ticker" aria-hidden="true"><span className="ticker-dot" />Other work: <strong>{ticks}</strong></div>
      <div className="btn-row">
        <button type="button" className="btn ghost small" onClick={runSync} disabled={busy}>readFileSync (blocks)</button>
        <button type="button" className="btn small" onClick={runAsync} disabled={busy}>{busy ? 'Reading…' : 'await readFile'}</button>
      </div>
      <ul className="demo-log" aria-live="polite">
        {log.length === 0 && <li className="muted">Click a button and watch the counter.</li>}
        {log.map(r => (
          <li key={r.id} className={r.ticks > 0 ? 'ok' : 'bad'}>
            <strong>{r.kind === 'sync' ? 'readFileSync' : 'readFile'}</strong>{' '}
            {r.kind === 'sync'
              ? `froze the counter: other work ran ${r.ticks} times in 1.5 s.`
              : `left the counter running: other work ran ${r.ticks} times in 1.5 s.`}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Exercise 2: module.exports vs exports ---------- */
const MODULE_PRESETS = [
  { id: 'add', label: 'exports.add = …', code: ex2Math },
  { id: 'reassign', label: 'exports = …', code: ex2Broken },
  { id: 'module', label: 'module.exports = …', code: ex2Module },
];

function describeExport(value) {
  if (typeof value === 'function') return `a function: ${value.name || '(anonymous)'}()`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    return keys.length ? `{ ${keys.join(', ')} }` : '{} (an empty object: nothing was exported)';
  }
  return String(value);
}

// A tiny version of what Node does: it wraps each file in a function and passes
// module and exports = module.exports. require() returns module.exports.
function runModule(code) {
  const module = { exports: {} };
  const wrapper = new Function('module', 'exports', code);
  wrapper(module, module.exports);
  return module.exports;
}

function ModuleDemo() {
  const [code, setCode] = useState(MODULE_PRESETS[0].code.trim());
  const [result, setResult] = useState(null);

  function choose(preset) {
    setCode(preset.code.trim());
    setResult(null);
  }

  function run() {
    try {
      const value = runModule(code);
      const empty = value && typeof value === 'object' && Object.keys(value).length === 0;
      setResult({ ok: !empty, text: describeExport(value) });
    } catch (err) {
      setResult({ ok: false, text: `${err.name}: ${err.message}` });
    }
  }

  return (
    <div className="demo">
      <p className="hint">Pick a module (or edit it), then see what <code>require()</code> would give back.</p>
      <div className="btn-row">
        {MODULE_PRESETS.map(p => (
          <button key={p.id} type="button" className="filter-pill" aria-pressed={code === p.code.trim()} onClick={() => choose(p)}>{p.label}</button>
        ))}
      </div>
      <label className="visually-hidden" htmlFor="module-code">Module code</label>
      <textarea id="module-code" className="input mono code-input" rows={5} spellCheck={false} value={code} onChange={e => { setCode(e.target.value); setResult(null); }} />
      <div className="btn-row">
        <button type="button" className="btn small" onClick={run}>require() this module</button>
      </div>
      <p className={`demo-status ${result ? (result.ok ? 'ok' : 'bad') : ''}`} aria-live="polite">
        {result ? <span><strong>require() returned</strong> {result.text}</span> : <span className="muted">Nothing run yet.</span>}
      </p>
    </div>
  );
}

/* ---------- Exercise 3: list files with their sizes ---------- */
function FolderDemo() {
  const [folder, setFolder] = useState(null);

  function onPick(e) {
    const picked = [...e.target.files];
    if (picked.length === 0) return;
    // webkitRelativePath is "folder/file" for top-level files and "folder/sub/file" deeper down.
    // stat.isFile() in the script also skips subfolders, so keep only the top level.
    const top = picked.filter(f => f.webkitRelativePath.split('/').length === 2);
    top.sort((a, b) => a.name.localeCompare(b.name));
    setFolder({ name: picked[0].webkitRelativePath.split('/')[0], files: top.map(f => ({ name: f.name, size: f.size })) });
    e.target.value = '';
  }

  return (
    <div className="demo">
      <p className="hint">Browsers cannot read your disk on their own, but you can choose a folder. The file names and sizes stay on your computer; nothing is uploaded.</p>
      <label className="btn small file-pick">
        Choose a folder…
        <input type="file" webkitdirectory="" directory="" multiple onChange={onPick} />
      </label>
      {folder && (
        <pre className="terminal" aria-live="polite"><code>
          <span className="prompt">{folder.name} $ node ex3-list-files.js</span>{'\n'}
          {folder.files.length === 0
            ? '(no files at the top level of this folder)'
            : folder.files.map(f => `${f.name}: ${f.size} bytes`).join('\n')}
        </code></pre>
      )}
    </div>
  );
}

/* ---------- Exercise 4: node_modules and .gitignore ---------- */
// Measured on my own week14 folder (find + stat), the React app from the previous class.
const WEEK14 = {
  project: { files: 26, bytes: 430788 },
  nodeModules: { files: 538, bytes: 46007895, packages: 23 },
  binaries: [
    { name: '@rolldown/binding-darwin-arm64', bytes: 19251440 },
    { name: 'lightningcss-darwin-arm64', bytes: 8532944 },
    { name: 'fsevents (macOS only)', bytes: 163626 },
  ],
};
const mb = bytes => `${(bytes / 1e6).toFixed(1)} MB`;

function GitignoreDemo() {
  const [ignored, setIgnored] = useState(true);
  const { project, nodeModules } = WEEK14;
  const files = project.files + (ignored ? 0 : nodeModules.files);
  const bytes = project.bytes + (ignored ? 0 : nodeModules.bytes);
  const fullBytes = project.bytes + nodeModules.bytes;
  const binaryBytes = WEEK14.binaries.reduce((sum, b) => sum + b.bytes, 0);

  return (
    <div className="demo">
      <p className="hint">What would <code>git add .</code> commit in my <code>week14</code> folder?</p>
      <label className="switch">
        <input type="checkbox" checked={ignored} onChange={e => setIgnored(e.target.checked)} />
        <span><code>node_modules</code> is in <code>.gitignore</code></span>
      </label>
      <dl className="inspect">
        <div><dt>files committed</dt><dd className={ignored ? 'ok' : 'bad'}><strong>{files}</strong></dd></div>
        <div><dt>size</dt><dd className={ignored ? 'ok' : 'bad'}><strong>{mb(bytes)}</strong></dd></div>
      </dl>
      <div className="size-bar" role="img" aria-label={`${mb(bytes)} of ${mb(fullBytes)}`}>
        <span style={{ width: `${Math.max(1, (bytes / fullBytes) * 100)}%` }} />
      </div>
      {ignored
        ? <p className="demo-status ok">Only my own code is committed. Anyone can run <code>npm install</code> to get the same {nodeModules.packages} packages from <code>package.json</code>.</p>
        : <p className="demo-status bad">{mb(binaryBytes)} of this is compiled for macOS on Apple chips (darwin-arm64), and would not work for a classmate on Windows or Linux.</p>}
      <ul className="demo-log">
        {WEEK14.binaries.map(b => (
          <li key={b.name}><strong>{b.name}</strong> · {mb(b.bytes)}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  // React draws the page after the browser looks for #node-lab etc., so scroll to the anchor ourselves
  // (links from my course homepage open a section directly).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    jump();
    // Web fonts can change the height of the sections above once they load, so jump again then.
    document.fonts?.ready.then(jump);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="topnav">
        <div className="container topnav-inner">
          <div className="owner">
            <strong>{STUDENT.name}</strong>
            <span>ID {STUDENT.id}</span>
          </div>
          <nav className="nav-pills" aria-label="Exercises">
            {NAV.map(([href, label]) => <a key={href} className="nav-pill" href={href}>{label}</a>)}
          </nav>
          <a className="home-link" href="../../index.html">← Course home</a>
          <ThemeToggle />
        </div>
      </header>

      <main className="container page" id="main" tabIndex={-1}>
        <section className="hero">
          <span className="badge">Week 14_2 · Practice Exercises</span>
          <h1>Node.js basics</h1>
          <p className="subtitle">
            Four practice exercises on reading files, CommonJS modules, listing a folder and <code>.gitignore</code>,
            then three Node.js projects: the server lab, the grade calculator practice challenge, and a server for my personal page.
            All the code is real and runs with <code>node</code>, and each part has a live demo you can try here.
          </p>
          <ul className="jump-cards">
            <li><a href="#exercise-1"><strong>Exercises 1–4</strong><span>fs, exports, listing files, .gitignore</span></a></li>
            <li><a href="#node-lab"><strong>Node.js server lab</strong><span>http routes, JSON, dotenv, 404 and 500</span></a></li>
            <li><a href="#grade-calculator"><strong>Grade calculator</strong><span>Practice challenge: averages, grades, grades.json</span></a></li>
            <li><a href="#personal-server"><strong>Personal page server</strong><span>Serves my homepage with http and fs</span></a></li>
          </ul>
        </section>

        <Exercise
          number={1}
          title="readFileSync vs readFile"
          question="What is the main difference between readFileSync and readFile?"
          answer={<>
            <p><code>readFileSync</code> is <strong>synchronous</strong>: it blocks the Node.js process until the file is completely read. All other code waits.</p>
            <p><code>readFile</code> (or <code>readFile</code> from <code>fs/promises</code> with <code>await</code>) is <strong>asynchronous</strong>: it starts the read and immediately returns control to the event loop, so Node can handle other requests while it waits for the file.</p>
            <p>Use the async methods in servers so one slow read does not block every other user.</p>
          </>}
          code={<>
            <Code label="node/ex1-read-file.js">{ex1Source}</Code>
            <Terminal command="node ex1-read-file.js">{`
1. before readFileSync
2. readFileSync finished: "Hello from Week 14_2!"
3. after readFileSync (this line had to wait)
4. start readFile (fs/promises)
5. readFile returned a Promise - other code keeps running
7. last line of the script runs before the async read finishes
6. readFile finished: "This small file is read by ex1-read-file.js."
`}</Terminal>
            <p className="hint">Line 7 prints before line 6: the script kept going while the async read was still running.</p>
          </>}
        >
          <BlockingDemo />
        </Exercise>

        <Exercise
          number={2}
          title="module.exports vs exports"
          question="What is the difference between module.exports and exports in CommonJS?"
          answer={<>
            <p><code>exports</code> is a reference to <code>module.exports</code>. You can add properties to it: <code>exports.add = (a, b) =&gt; a + b</code> works fine.</p>
            <p>But if you reassign <code>exports</code> directly (<code>exports = function () {'{}'}</code>), it no longer points to <code>module.exports</code> and nothing gets exported, because <code>require()</code> always returns <code>module.exports</code>.</p>
            <p>When exporting a single value, always use <code>module.exports = …</code>.</p>
          </>}
          code={<>
            <Code label="node/ex2/math-exports.js">{ex2Math}</Code>
            <Code label="node/ex2/broken-exports.js">{ex2Broken}</Code>
            <Code label="node/ex2/module-exports.js">{ex2Module}</Code>
            <Code label="node/ex2/main.js">{ex2Main}</Code>
            <Terminal command="node ex2/main.js">{`
math-exports.js   -> { add: [Function (anonymous)], subtract: [Function (anonymous)] } | add(2, 3) = 5
broken-exports.js -> {} | typeof: object
module-exports.js -> function | Hello, Ruziboy!
`}</Terminal>
          </>}
        >
          <ModuleDemo />
        </Exercise>

        <Exercise
          number={3}
          title="List files and their sizes"
          question="Write a Node.js script that reads all files in the current directory and prints their names and sizes."
          answer={<>
            <p><code>fs.readdir('.')</code> returns the names in the current directory. For each one, <code>fs.stat()</code> gives its details: <code>stat.isFile()</code> skips folders and <code>stat.size</code> is the size in bytes.</p>
            <p>Both come from <code>fs/promises</code>, so the script uses <code>await</code> and never blocks.</p>
          </>}
          code={<>
            <Code label="node/ex3-list-files.js">{ex3Source}</Code>
            <Terminal command="node ex3-list-files.js">{`
ex1-read-file.js: 961 bytes
ex3-list-files.js: 424 bytes
package.json: 204 bytes
sample.txt: 67 bytes
`}</Terminal>
            <p className="hint">The <code>ex2</code> folder is not listed, because <code>stat.isFile()</code> is false for folders.</p>
          </>}
        >
          <FolderDemo />
        </Exercise>

        <Exercise
          number={4}
          title="Why node_modules goes in .gitignore"
          question="Why should node_modules be added to .gitignore?"
          answer={<>
            <p><code>node_modules</code> can contain hundreds of thousands of files and many megabytes of data, and it is completely reproducible by running <code>npm install</code> from <code>package.json</code>.</p>
            <p>Committing it would make the repository huge and slow to clone, and could include platform-specific binary files that differ between operating systems.</p>
          </>}
          code={<>
            <Code label=".gitignore (this repository)">{'node_modules'}</Code>
            <Terminal command="git check-ignore -v week14/node_modules/vite/package.json">{`
.gitignore:1:node_modules	week14/node_modules/vite/package.json
`}</Terminal>
            <Code label="Get node_modules back after cloning">{`
git clone <repo-url>
cd week14
npm install   # reads package.json and package-lock.json
`}</Code>
          </>}
        >
          <GitignoreDemo />
        </Exercise>

        <NodeProjects />
      </main>

      <footer className="site-footer">
        <div className="container">© 2026 {STUDENT.name} ({STUDENT.id}) · Web Programming · Week 14_2 · Node.js Basics</div>
      </footer>
    </>
  );
}
