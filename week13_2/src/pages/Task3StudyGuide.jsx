import { useState } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import BrowserFrame from '../components/BrowserFrame.jsx';
import Card from '../components/Card.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import Hero from '../components/Hero.jsx';

/* ---------- Exercise 1: <Link> keeps React state, <a href> reloads and loses it ---------- */
function Shell({ onFullReload }) {
  const [count, setCount] = useState(0); // state that lives in the app shell
  return (
    <div className="mini-site">
      <header className="mini-header">
        <strong>Counter: {count}</strong>
        <button type="button" className="btn small" onClick={() => setCount(c => c + 1)}>+1</button>
      </header>
      <div className="mini-main mini-page">
        <p>Click +1 a few times, then switch pages both ways:</p>
        <div className="btn-row">
          <Link className="btn small" to="/about">{'<Link to="/about">'}</Link>
          <Link className="btn small" to="/">{'<Link to="/">'}</Link>
          <a className="btn small ghost" href="/about" onClick={e => onFullReload(e, '/about')}>{'<a href="/about">'}</a>
        </div>
        <Outlet />
      </div>
    </div>
  );
}


function Exercise1() {
  const [reloads, setReloads] = useState(0); // changing the key remounts the app = a fake full page load
  const [startPath, setStartPath] = useState('/');

  // A real <a href> asks the browser for a brand-new page, so all React state is lost.
  // Here we simulate that by remounting the demo app at the new path.
  function fullReload(e, path) {
    e.preventDefault();
    setStartPath(path);
    setReloads(count => count + 1);
  }

  return (
    <Card badge="Exercise 1" title="Link vs <a href>" description="<Link> changes the URL without reloading, so state survives. <a href> loads a whole new page, so the counter resets to 0.">
      <BrowserFrame label="Link vs a demo" initialPath={startPath} frameKey={reloads}>
        <Routes>
          <Route element={<Shell onFullReload={fullReload} />}>
            <Route path="/" element={<p className="hint">You are on Home.</p>} />
            <Route path="/about" element={<p className="hint">You are on About.</p>} />
          </Route>
        </Routes>
      </BrowserFrame>
      <p className="hint" style={{ marginTop: 10 }}>Full page loads so far: <strong>{reloads}</strong></p>
      <CodeBlock title="Answer" code={`
// ✗ Full page reload: the app restarts and state is lost
<a href="/about">About</a>

// ✓ Client-side navigation: only the route content changes
import { Link } from 'react-router-dom';
<Link to="/about">About</Link>`} />
    </Card>
  );
}

/* ---------- Exercise 2: several params in one path ---------- */
const USERS = { 1: 'Amir', 2: 'Dilnoza' };
const POSTS = { 10: 'My first React app', 11: 'Why I like Router', 20: 'CSS Grid tips' };

function PostPage() {
  const { userId, postId } = useParams(); // both come from the URL, always as strings
  return (
    <div className="mini-page">
      <h3 className="mini-title">{POSTS[postId] ?? 'Unknown post'}</h3>
      <p>by {USERS[userId] ?? 'unknown user'}</p>
      <pre className="payload">useParams() = {JSON.stringify({ userId, postId })}</pre>
    </div>
  );
}

function Exercise2() {
  return (
    <Card badge="Exercise 2" title="Nested params with useParams" description="One route can hold more than one parameter: /users/:userId/posts/:postId.">
      <BrowserFrame label="Nested params demo" initialPath="/users/1/posts/10">
        <div className="mini-site">
          <nav className="mini-nav mini-header" aria-label="Posts">
            <NavLink to="/users/1/posts/10">/users/1/posts/10</NavLink>
            <NavLink to="/users/1/posts/11">/users/1/posts/11</NavLink>
            <NavLink to="/users/2/posts/20">/users/2/posts/20</NavLink>
          </nav>
          <div className="mini-main">
            <Routes>
              <Route path="/users/:userId/posts/:postId" element={<PostPage />} />
            </Routes>
          </div>
        </div>
      </BrowserFrame>
      <CodeBlock title="Answer" code={`
<Route path="/users/:userId/posts/:postId" element={<PostPage />} />

function PostPage() {
  const { userId, postId } = useParams();
  // "/users/1/posts/10" → { userId: "1", postId: "10" }
}`} />
    </Card>
  );
}

/* ---------- Exercise 3: navigate('/success', { replace: true }) ---------- */
function CheckoutPage({ replace }) {
  const navigate = useNavigate();
  return (
    <div className="mini-page">
      <h3 className="mini-title">Checkout</h3>
      <p>Pay, then we send you to /success. Afterwards, press ← Back in the address bar.</p>
      <button type="button" className="btn small" style={{ justifySelf: 'start' }} onClick={() => navigate('/success', { replace })}>
        Pay now → navigate('/success'{replace ? ', { replace: true }' : ''})
      </button>
    </div>
  );
}


function Exercise3() {
  // Our own copy of the history stack. Every history entry has a unique location.key,
  // so PUSH adds one, REPLACE overwrites the current one, and POP (Back/Forward) finds it by key.
  const [stack, setStack] = useState({ entries: [], index: 0 });
  const [replace, setReplace] = useState(true);

  function track(_message, location, type) {
    const entry = { key: location.key, path: location.pathname };
    setStack(prev => {
      const found = prev.entries.findIndex(item => item.key === entry.key);
      if (type === 'POP') {
        return found === -1 ? { entries: [entry], index: 0 } : { ...prev, index: found }; // first load, or Back/Forward
      }
      if (type === 'REPLACE') {
        const entries = [...prev.entries];
        entries[prev.index] = entry;
        return { entries, index: prev.index };
      }
      const entries = [...prev.entries.slice(0, prev.index + 1), entry]; // PUSH drops any "forward" entries
      return { entries, index: entries.length - 1 };
    });
  }

  return (
    <Card badge="Exercise 3" title="navigate('/success', { replace: true })" description="replace swaps the current history entry instead of adding one, so Back skips the checkout page and can't submit the payment twice.">
      <label className="choice" style={{ width: 'fit-content', marginBottom: 12 }}>
        <input type="checkbox" checked={replace} onChange={e => { setReplace(e.target.checked); }} />
        Use {'{ replace: true }'}
      </label>
      <div className="grid-2">
        <BrowserFrame label="Replace demo" initialPath="/" frameKey={String(replace)} onNavigate={track}>
          <div className="mini-site">
            <nav className="mini-nav mini-header" aria-label="Shop">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/cart">Cart</NavLink>
              <NavLink to="/checkout">Checkout</NavLink>
            </nav>
            <div className="mini-main">
              <Routes>
                <Route path="/" element={<div className="mini-page"><p>Home. Go to Cart, then Checkout.</p></div>} />
                <Route path="/cart" element={<div className="mini-page"><p>Cart: 2 items.</p><Link to="/checkout">Go to checkout →</Link></div>} />
                <Route path="/checkout" element={<CheckoutPage replace={replace} />} />
                <Route path="/success" element={<div className="mini-page"><h3 className="mini-title">Payment successful ✓</h3><p>Now press ← Back.</p></div>} />
              </Routes>
            </div>
          </div>
        </BrowserFrame>
        <div className="form">
          <p className="panel-label">History stack</p>
          <ol className="history-stack">
            {stack.entries.map((entry, index) => (
              <li key={entry.key} className={index === stack.index ? 'current' : ''}>{entry.path}{index === stack.index && <span> ← you are here</span>}</li>
            ))}
          </ol>
          <p className="hint">With replace on, /checkout is overwritten by /success, so Back goes to /cart.</p>
        </div>
      </div>
      <CodeBlock title="Answer" code={`
const navigate = useNavigate();

function handlePay() {
  // ...payment succeeds
  navigate('/success', { replace: true }); // checkout is replaced, not stacked
}`} />
    </Card>
  );
}

/* ---------- Exercise 4: nested layout with <Outlet /> ---------- */
function DashboardLayout() {
  return (
    <div className="dash">
      <aside className="dash-side" aria-label="Dashboard">
        <strong>Dashboard</strong>
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="/dashboard/grades">Grades</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </aside>
      <div className="dash-main">
        {/* The child route renders here; the sidebar never re-mounts. */}
        <Outlet />
      </div>
    </div>
  );
}

function Exercise4() {
  return (
    <Card badge="Exercise 4" title="Nested layouts with <Outlet />" description="The sidebar belongs to the parent route; each child page renders in the parent's <Outlet />.">
      <BrowserFrame label="Outlet demo" initialPath="/dashboard">
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<div className="mini-page"><h3 className="mini-title">Overview</h3><p>Index route: shown at exactly /dashboard.</p></div>} />
            <Route path="grades" element={<div className="mini-page"><h3 className="mini-title">Grades</h3><p>Web Programming: A</p></div>} />
            <Route path="settings" element={<div className="mini-page"><h3 className="mini-title">Settings</h3><p>Theme, language, notifications.</p></div>} />
          </Route>
        </Routes>
      </BrowserFrame>
      <CodeBlock title="Answer" code={`
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />      {/* /dashboard */}
  <Route path="grades" element={<Grades />} />    {/* /dashboard/grades */}
  <Route path="settings" element={<Settings />} />
</Route>

function DashboardLayout() {
  return (
    <>
      <Sidebar />
      <Outlet />   {/* child page goes here */}
    </>
  );
}`} />
    </Card>
  );
}

export default function Task3StudyGuide() {
  return (
    <>
      <Hero badge="Study Guide · Exercises 1–4" title="Task 3: Study Guide Exercises (1–4)" subtitle="Interactive demos with code answers: Link vs <a>, nested params, replace navigation and <Outlet />" />
      <Exercise1 />
      <Exercise2 />
      <Exercise3 />
      <Exercise4 />
    </>
  );
}
