import { useEffect, useRef, useState } from 'react';

export default function EffectsLab() {
  return <div className="task-stack effects-grid"><DependencyPatterns /><TimerSubscriptions /><RaceConditionDemo /><DerivedStateDemo /><LoopGuardDemo /></div>;
}

function DependencyPatterns() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const emptyRuns = useRef(0);
  const countRuns = useRef(0);
  const everyRuns = useRef(0);
  const emptyNode = useRef(null);
  const countNode = useRef(null);
  const everyNode = useRef(null);
  useEffect(() => { emptyNode.current.textContent = ++emptyRuns.current; }, []);
  useEffect(() => { countNode.current.textContent = ++countRuns.current; }, [count]);
  useEffect(() => { everyNode.current.textContent = ++everyRuns.current; });
  return <article className="panel lab-card"><div className="study-title"><span className="task-badge">01</span><div><h2>The Three Dependency Patterns <span className="secondary">(Slide 9)</span></h2><p className="secondary">Compare an empty array, [count], and no dependency array.</p></div></div>
    <div className="run-counts"><div><span>[]</span><strong ref={emptyNode}>0</strong></div><div><span>[count]</span><strong ref={countNode}>0</strong></div><div><span>No array</span><strong ref={everyNode}>0</strong></div></div>
    <div className="inline-controls"><button className="button primary" type="button" onClick={() => setCount(value => value + 1)}>Update count ({count})</button><label className="text-control">Unrelated text<input value={text} onChange={event => setText(event.target.value)} placeholder="Type to re-render" /></label></div>
    <p className="note">Effect counts use refs and DOM refs, so tracking them does not cause another render. StrictMode runs extra effects in development, so initial counts can be 2.</p>
  </article>;
}

function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(id); }, []);
  return <div className="clock-display"><strong>{now.toLocaleTimeString()}</strong><span className="live-indicator">Live interval</span></div>;
}

function TimerSubscriptions() {
  const [mounted, setMounted] = useState(true);
  return <article className="panel lab-card"><div className="study-title"><span className="task-badge">02</span><div><h2>Cleanup Functions: Timers &amp; Subscriptions <span className="secondary">(Slide 18–20)</span></h2><p className="secondary">Mount and unmount a clock that starts and clears an interval.</p></div></div><button className="button" type="button" onClick={() => setMounted(value => !value)}>{mounted ? 'Unmount clock' : 'Mount clock'}</button>{mounted ? <LiveClock /> : <p className="empty-message">The clock is unmounted and its interval has been cleared.</p>}</article>;
}

function RaceConditionDemo() {
  const [abortEnabled, setAbortEnabled] = useState(true);
  const [value, setValue] = useState('No response yet');
  const [status, setStatus] = useState('Start a slow request, then a fast one.');
  const controllerRef = useRef(null);
  const controllers = useRef(new Set());
  const timers = useRef(new Set());
  const sequence = useRef(0);
  useEffect(() => () => { controllers.current.forEach(controller => controller.abort()); timers.current.forEach(timer => window.clearTimeout(timer)); }, []);

  function waitFor(label, delay, signal) {
    return new Promise((resolve, reject) => {
      const id = window.setTimeout(() => { timers.current.delete(id); resolve(label); }, delay);
      timers.current.add(id);
      signal.addEventListener('abort', () => {
        window.clearTimeout(id); timers.current.delete(id);
        const error = new Error('Request cancelled.'); error.name = 'AbortError'; reject(error);
      }, { once: true });
    });
  }

  async function runRequest(label, delay) {
    if (abortEnabled) controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller; controllers.current.add(controller);
    const requestId = ++sequence.current;
    setStatus(`Request ${requestId} (“${label}”) running…`);
    try {
      const result = await waitFor(label, delay, controller.signal);
      setValue(result); setStatus(`Request ${requestId} finished. Displayed value: “${result}”.`);
    } catch (error) {
      if (error.name === 'AbortError') { setStatus(`Request ${requestId} was cancelled by cleanup.`); return; }
      setStatus(error.message);
    } finally { controllers.current.delete(controller); }
  }

  return <article className="panel lab-card"><div className="study-title"><span className="task-badge">03</span><div><h2>Race Conditions: Why We Abort <span className="secondary">(Slide 21–24)</span></h2><p className="secondary">Start slow, then fast. With cleanup, an older request cannot overwrite the newer result.</p></div></div>
    <div className="race-cards"><section className="race-card without"><h3>WITHOUT AbortController</h3><p>The slow “a” response can finish last and replace “abc”.</p></section><section className="race-card with"><h3>WITH AbortController Cleanup</h3><p>The previous request is cancelled when the next starts.</p></section></div>
    <label className="switch-row"><input type="checkbox" checked={abortEnabled} onChange={event => setAbortEnabled(event.target.checked)} /> Abort previous request</label>
    <div className="inline-controls"><button className="button" type="button" onClick={() => runRequest('a', 2000)}>Slow request (2.0s)</button><button className="button primary" type="button" onClick={() => runRequest('abc', 500)}>Fast request (0.5s)</button></div><div className="race-result"><span>Displayed value</span><strong>{value}</strong><p role="status">{status}</p></div>
  </article>;
}

function DerivedStateDemo() {
  const [first, setFirst] = useState('Ruziboy');
  const [last, setLast] = useState('Akhmadaliev');
  const fullName = `${first.trim()} ${last.trim()}`.trim();
  return <article className="panel lab-card"><div className="study-title"><span className="task-badge">04</span><div><h2>When NOT to Use useEffect: Derived State <span className="secondary">(Slide 35–37)</span></h2><p className="secondary">Compute values during render instead of storing duplicate state.</p></div></div>
    <div className="derived-columns"><div className="code-example bad-code"><h3>Bad: extra state and effect</h3><pre><code>{'const [fullName, setFullName] = useState(\'\');\nuseEffect(() => { setFullName(first + \' \' + last); }, [first, last]);'}</code></pre></div><div className="code-example good-code"><h3>Good: derive during render</h3><pre><code>{'const fullName = first + \' \' + last;'}</code></pre></div></div>
    <div className="name-fields"><label>First name<input value={first} onChange={event => setFirst(event.target.value)} /></label><label>Last name<input value={last} onChange={event => setLast(event.target.value)} /></label></div><p className="derived-name">Full name: <strong>{fullName || '—'}</strong></p>
  </article>;
}

function LoopGuardDemo() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);
  useEffect(() => () => window.clearInterval(timerRef.current), []);
  useEffect(() => {
    if (running && count >= 25) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
      setRunning(false);
    }
  }, [count, running]);
  function simulate() {
    if (running) return;
    setRunning(true);
    timerRef.current = window.setInterval(() => setCount(current => Math.min(current + 1, 25)), 70);
  }
  function reset() { window.clearInterval(timerRef.current); timerRef.current = null; setRunning(false); setCount(0); }
  return <article className="panel lab-card"><div className="study-title"><span className="task-badge">05</span><div><h2>Infinite Loop Trap &amp; Guarded Circuit Breaker <span className="secondary">(Slide 32–34)</span></h2><p className="secondary">The guarded simulation always stops at 25.</p></div></div>
    <div className="loop-readout"><strong>{count}</strong><span>{running ? 'Guard active…' : count === 25 ? 'Stopped safely at 25.' : 'Ready'}</span></div><div className="inline-controls"><button className="button danger-button" type="button" onClick={simulate} disabled={running || count === 25}>Simulate Infinite Loop (Guarded at 25)</button><button className="button" type="button" onClick={reset}>Reset</button></div>
  </article>;
}
