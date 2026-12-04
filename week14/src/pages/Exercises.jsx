import { useEffect, useState } from 'react';

const POSTS = 'https://jsonplaceholder.typicode.com/posts';

function Code({ children }) {
  return <pre className="code-block"><code>{children.trim()}</code></pre>;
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
          {code}
        </div>
        <div className="exercise-demo">
          <h3 className="mini-title">Try it live</h3>
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Exercise 1: why the effect callback cannot be async ---------- */
function AsyncReturnDemo() {
  const [results, setResults] = useState([]);
  function run(kind) {
    // We call the callbacks ourselves to see what React would receive. (Passing the async one
    // to useEffect for real would break cleanup, which is the point of the exercise.)
    const returned = kind === 'async'
      ? (async () => { /* await fetch(...) */ })()
      : (() => { const controller = new AbortController(); return () => controller.abort(); })();
    const description = returned instanceof Promise
      ? 'a Promise → React ignores it, so no cleanup ever runs'
      : typeof returned === 'function'
        ? 'a function → React runs it as the cleanup'
        : 'undefined → nothing to clean up';
    setResults(prev => [{ id: Date.now() + kind, kind, description, ok: !(returned instanceof Promise) }, ...prev].slice(0, 4));
  }
  return (
    <div className="demo">
      <p className="hint">What does each effect callback return to React?</p>
      <div className="btn-row">
        <button type="button" className="btn ghost small" onClick={() => run('async')}>useEffect(async () =&gt; …)</button>
        <button type="button" className="btn small" onClick={() => run('sync')}>useEffect(() =&gt; … return cleanup)</button>
      </div>
      <ul className="demo-log" aria-live="polite">
        {results.length === 0 && <li className="muted">Click a button to call the callback.</li>}
        {results.map(r => (
          <li key={r.id} className={r.ok ? 'ok' : 'bad'}>
            <strong>{r.kind === 'async' ? 'async callback' : 'normal callback'}</strong> returned {r.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Exercise 2: fetch post #1 on mount ---------- */
function PostDetail({ id = 1 }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch(`${POSTS}/${id}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="demo-status"><span className="spinner small" aria-hidden="true" /> Loading...</p>;
  if (error) return <p className="demo-status bad" role="alert">Error: {error}</p>;
  return <h4 className="post-title">{post.title}</h4>;
}

function PostDetailDemo() {
  const [mount, setMount] = useState({ key: 0, id: 1 });
  return (
    <div className="demo">
      <div className="demo-output" aria-live="polite">
        <PostDetail key={mount.key} id={mount.id} />
      </div>
      <p className="hint">Fetching <code>/posts/{mount.id}</code></p>
      <div className="btn-row">
        <button type="button" className="btn small" onClick={() => setMount(m => ({ key: m.key + 1, id: 1 }))}>Remount (post #1)</button>
        <button type="button" className="btn ghost small" onClick={() => setMount(m => ({ key: m.key + 1, id: 9999 }))}>Try post #9999 (404)</button>
      </div>
    </div>
  );
}

/* ---------- Exercise 3: JSON.parse vs response.json() ---------- */
function ParseDemo() {
  const [viaJson, setViaJson] = useState(null);
  const [viaParse, setViaParse] = useState(null);
  const [text, setText] = useState('{ "id": 1, "title": "hello" }');

  async function compare() {
    setViaJson('Loading…'); setViaParse('Loading…');
    try {
      const a = await fetch(`${POSTS}/1`);
      const promise = a.json(); // returns a Promise
      const data = await promise;
      setViaJson(`res.json() returned a ${promise.constructor.name}; after await: ${typeof data} with title "${data.title.slice(0, 28)}…"`);

      const b = await fetch(`${POSTS}/1`);
      const raw = await b.text(); // a string in memory
      const parsed = JSON.parse(raw); // synchronous
      setViaParse(`res.text() gave a ${typeof raw} (${raw.length} chars); JSON.parse → ${typeof parsed}, same title: ${parsed.title === data.title}`);
    } catch (e) {
      setViaJson(`Error: ${e.message}`); setViaParse('');
    }
  }

  let parseResult;
  try { parseResult = { ok: true, value: JSON.stringify(JSON.parse(text)) }; }
  catch (e) { parseResult = { ok: false, value: e.message }; }

  return (
    <div className="demo">
      <button type="button" className="btn small" onClick={compare}>Fetch post #1 both ways</button>
      <ul className="demo-log" aria-live="polite">
        <li className={viaJson ? 'ok' : 'muted'}><strong>await res.json()</strong> {viaJson ?? 'not run yet'}</li>
        <li className={viaParse ? 'ok' : 'muted'}><strong>JSON.parse(await res.text())</strong> {viaParse ?? 'not run yet'}</li>
      </ul>
      <label className="label" htmlFor="json-text">JSON.parse(text) runs synchronously on a string you already have:</label>
      <input id="json-text" className="input mono" value={text} onChange={e => setText(e.target.value)} spellCheck="false" />
      <p className={parseResult.ok ? 'demo-status ok' : 'demo-status bad'}>{parseResult.ok ? `→ ${parseResult.value}` : `SyntaxError: ${parseResult.value}`}</p>
    </div>
  );
}

/* ---------- Exercise 4: check status and content-type ---------- */
const TARGETS = [
  { label: 'JSON post (200)', url: `${POSTS}/1` },
  { label: 'Missing post (404)', url: `${POSTS}/9999` },
  { label: 'HTML page (200, not JSON)', url: './index.html' },
];

function InspectDemo() {
  const [target, setTarget] = useState(TARGETS[0].url);
  const [report, setReport] = useState(null);

  async function inspect() {
    setReport({ loading: true });
    try {
      const res = await fetch(target);
      const type = res.headers.get('content-type') ?? '(none)';
      let outcome;
      if (!res.ok) outcome = { ok: false, text: `Stopped: HTTP error ${res.status}, so the body is not parsed.` };
      else if (!type.includes('application/json')) outcome = { ok: false, text: `Stopped: content-type is "${type.split(';')[0]}", not JSON. res.json() would throw a SyntaxError.` };
      else {
        const data = await res.json();
        outcome = { ok: true, text: `Parsed JSON: { id: ${data.id}, title: "${String(data.title).slice(0, 30)}…" }` };
      }
      setReport({ status: res.status, statusText: res.statusText, ok: res.ok, type, outcome });
    } catch (e) {
      setReport({ error: e.message });
    }
  }

  return (
    <div className="demo">
      <div className="search-row">
        <label className="visually-hidden" htmlFor="inspect-url">Request</label>
        <select id="inspect-url" className="select" value={target} onChange={e => { setTarget(e.target.value); setReport(null); }}>
          {TARGETS.map(t => <option key={t.url} value={t.url}>{t.label}</option>)}
        </select>
        <button type="button" className="btn small" onClick={inspect}>Inspect response</button>
      </div>
      {report?.loading && <p className="demo-status"><span className="spinner small" aria-hidden="true" /> Fetching…</p>}
      {report?.error && <p className="demo-status bad">Network error: {report.error}</p>}
      {report?.outcome && (
        <dl className="inspect" aria-live="polite">
          <div><dt>res.status</dt><dd>{report.status} {report.statusText}</dd></div>
          <div><dt>res.ok</dt><dd className={report.ok ? 'ok' : 'bad'}>{String(report.ok)}</dd></div>
          <div><dt>content-type</dt><dd>{report.type}</dd></div>
          <div><dt>result</dt><dd className={report.outcome.ok ? 'ok' : 'bad'}>{report.outcome.text}</dd></div>
        </dl>
      )}
    </div>
  );
}

export default function Exercises() {
  return (
    <>
      <section className="page-head">
        <span className="badge">Week 14 · Practice exercises</span>
        <h1>Exercises 1–4</h1>
        <p className="subtitle">Async effects, fetching on mount, parsing JSON and checking responses. Each exercise has the answer, the code and a live demo.</p>
        <nav className="exercise-jump" aria-label="Jump to exercise">
          {[1, 2, 3, 4].map(n => <a key={n} href={`#exercise-${n}`} onClick={e => { e.preventDefault(); document.getElementById(`exercise-${n}`)?.scrollIntoView({ behavior: 'smooth' }); }}>Exercise {n}</a>)}
        </nav>
      </section>

      <Exercise
        number={1}
        title="Why can't the useEffect callback be async?"
        question="Why can't you mark the useEffect callback itself as async?"
        answer={<>
          <p>An <code>async</code> function always returns a Promise. React expects the effect callback to return either nothing (<code>undefined</code>) or a cleanup function. If it gets a Promise, it ignores it, so your cleanup never runs. That causes memory leaks and “setState on an unmounted component” warnings.</p>
          <p>The fix: define an inner async function and call it immediately inside the effect.</p>
        </>}
        code={<Code>{`
// ✗ Wrong: the callback returns a Promise, so cleanup is lost
useEffect(async () => {
  const res = await fetch(url);
  setData(await res.json());
}, [url]);

// ✓ Right: an inner async function, and a real cleanup
useEffect(() => {
  const controller = new AbortController();
  const load = async () => {
    const res = await fetch(url, { signal: controller.signal });
    setData(await res.json());
  };
  load();
  return () => controller.abort();
}, [url]);
`}</Code>}
      >
        <AsyncReturnDemo />
      </Exercise>

      <Exercise
        number={2}
        title="Fetch post #1 on mount"
        question="Write a component that fetches post #1 from JSONPlaceholder when it mounts, and shows the title or an error message."
        answer={<>
          <p>Keep three pieces of state (<code>post</code>, <code>loading</code>, <code>error</code>), fetch inside an inner async function in <code>useEffect</code> with an empty dependency array, check <code>res.ok</code>, and abort the request in the cleanup. The demo is this component.</p>
          <p>One fix to the usual answer: in development, Strict Mode runs the effect twice and aborts the first request. If <code>finally</code> still calls <code>setLoading(false)</code> for that aborted run, the component renders <code>post.title</code> while <code>post</code> is <code>null</code> and crashes. Only call it when the request was not aborted.</p>
        </>}
        code={<Code>{`
function PostDetail() {
  const [post, setPost]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        setPost(data);
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        // Skip this for an aborted request (e.g. Strict Mode's first run),
        // otherwise loading turns false while post is still null.
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;
  return <h2>{post.title}</h2>;
}
`}</Code>}
      >
        <PostDetailDemo />
      </Exercise>

      <Exercise
        number={3}
        title="JSON.parse(text) vs response.json()"
        question="What is the difference between JSON.parse(text) and response.json()?"
        answer={<>
          <p><code>response.json()</code> is a Fetch API method that reads the response body stream and parses it as JSON. It returns a Promise.</p>
          <p><code>JSON.parse(text)</code> is synchronous: it parses a string you already have in memory.</p>
          <p>In a fetch workflow, use <code>await res.json()</code>. <code>JSON.parse(await res.text())</code> also works, but it is longer and unnecessary.</p>
        </>}
        code={<Code>{`
// Fetch API: reads the body stream, returns a Promise
const data = await res.json();

// Same result, more steps
const text = await res.text();   // string
const same = JSON.parse(text);   // synchronous

// JSON.parse on a string you already have
JSON.parse('{ "id": 1 }');       // { id: 1 }
JSON.parse('{ id: 1 }');         // SyntaxError
`}</Code>}
      >
        <ParseDemo />
      </Exercise>

      <Exercise
        number={4}
        title="Check the status code and content-type"
        question="Your fetch succeeds (HTTP 200) but the data looks wrong. How would you check the status code and content-type programmatically?"
        answer={<>
          <p>Read <code>res.status</code> and <code>res.headers.get('content-type')</code>, and check <code>res.ok</code> (true for 200–299) before parsing.</p>
          <p>A 200 with <code>text/html</code> usually means you fetched a web page (for example a wrong URL or a login page), not your API, so <code>res.json()</code> would throw.</p>
        </>}
        code={<Code>{`
const res = await fetch('/api/data');
console.log(res.status);                      // e.g. 200, 404, 500
console.log(res.headers.get('content-type')); // e.g. "application/json"
if (!res.ok) throw new Error(\`HTTP error: \${res.status}\`);

const type = res.headers.get('content-type') ?? '';
if (!type.includes('application/json')) {
  throw new Error(\`Expected JSON but got \${type}\`);
}
const data = await res.json();
`}</Code>}
      >
        <InspectDemo />
      </Exercise>
    </>
  );
}
