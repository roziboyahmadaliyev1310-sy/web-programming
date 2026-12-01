import { createContext, useContext, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import BrowserFrame from '../components/BrowserFrame.jsx';
import Card from '../components/Card.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import ConsoleLog from '../components/ConsoleLog.jsx';
import Hero from '../components/Hero.jsx';
import SubTabs from '../components/SubTabs.jsx';
import { useConsoleLog } from '../hooks.js';

/* Each demo gets log() as a prop and writes what happens to the Console Event Log. */

/* ---------- 01 Setup & 404 ---------- */
function Demo01() {
  return (
    <div className="mini-site">
      <nav className="mini-nav mini-header" aria-label="Demo 01">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/oops">Broken link</Link>
      </nav>
      <div className="mini-main">
        <Routes>
          <Route path="/" element={<div className="mini-page"><h3 className="mini-title">Home</h3><p>Matched path="/".</p></div>} />
          <Route path="/about" element={<div className="mini-page"><h3 className="mini-title">About</h3><p>Matched path="/about".</p></div>} />
          <Route path="*" element={<NotFoundBox />} />
        </Routes>
      </div>
    </div>
  );
}

function NotFoundBox() {
  const { pathname } = useLocation();
  return <div className="mini-page"><p className="mini-kicker">404</p><h3 className="mini-title">No route matches "{pathname}"</h3><p>The path="*" route catches everything else.</p></div>;
}

const SOURCE_01 = `
// main.jsx
import { BrowserRouter } from 'react-router-dom';
createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />  {/* always last */}
</Routes>`;

/* ---------- 02 Link vs NavLink ---------- */
function Demo02() {
  return (
    <div className="mini-site">
      <div className="mini-header compare">
        <div><p className="panel-label">Link</p><nav className="mini-nav" aria-label="Plain links"><Link to="/">Home</Link><Link to="/blog">Blog</Link><Link to="/shop">Shop</Link></nav></div>
        <div><p className="panel-label">NavLink</p><nav className="mini-nav" aria-label="Nav links"><NavLink to="/" end>Home</NavLink><NavLink to="/blog">Blog</NavLink><NavLink to="/shop">Shop</NavLink></nav></div>
      </div>
      <div className="mini-main mini-page">
        <Routes>
          <Route path="*" element={<ActiveReadout />} />
        </Routes>
      </div>
    </div>
  );
}

function ActiveReadout() {
  const { pathname } = useLocation();
  return <p>Current path: <code>{pathname}</code>. Only the <strong>NavLink</strong> row highlights it, using the <code>active</code> class and <code>aria-current="page"</code>.</p>;
}

const SOURCE_02 = `
// Link: just navigates
<Link to="/blog">Blog</Link>

// NavLink: navigates AND knows if it is active
<NavLink to="/blog">Blog</NavLink>
// → <a class="active" aria-current="page">

// Custom active style
<NavLink
  to="/blog"
  className={({ isActive }) => isActive ? 'nav active' : 'nav'}
>Blog</NavLink>

// "end" so "/" is not active on every page
<NavLink to="/" end>Home</NavLink>`;

/* ---------- 03 useParams ---------- */
const PRODUCTS = [
  { id: '1', name: 'Keyboard', price: 59 },
  { id: '2', name: 'Mouse', price: 25 },
  { id: '3', name: 'Monitor', price: 189 },
];

function ProductPage() {
  const { productId } = useParams();
  const product = PRODUCTS.find(item => item.id === productId);
  return (
    <div className="mini-page">
      <pre className="payload">useParams() = {JSON.stringify({ productId })}</pre>
      {product ? <p><strong>{product.name}</strong> · ${product.price}</p> : <p>No product with id "{productId}".</p>}
    </div>
  );
}

function Demo03() {
  return (
    <div className="mini-site">
      <nav className="mini-nav mini-header" aria-label="Products">
        {PRODUCTS.map(product => <NavLink key={product.id} to={`/products/${product.id}`}>{product.name}</NavLink>)}
        <NavLink to="/products/99">id 99</NavLink>
      </nav>
      <div className="mini-main">
        <Routes>
          <Route path="/products/:productId" element={<ProductPage />} />
          <Route path="*" element={<div className="mini-page"><p>Pick a product above.</p></div>} />
        </Routes>
      </div>
    </div>
  );
}

const SOURCE_03 = `
<Route path="/products/:productId" element={<ProductPage />} />

function ProductPage() {
  const { productId } = useParams();     // always a string
  const product = products.find(p => p.id === productId);
  if (!product) return <p>Not found</p>;
  return <h2>{product.name}</h2>;
}`;

/* ---------- 04 useNavigate ---------- */
function NavigateControls({ log }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const go = (label, ...args) => { log(`04 ${label}`); navigate(...args); };
  return (
    <div className="mini-page">
      <p>Current page: <code>{pathname}</code></p>
      <div className="btn-row">
        <button type="button" className="btn small" onClick={() => go("navigate('/step-2')", '/step-2')}>Push /step-2</button>
        <button type="button" className="btn small" onClick={() => go("navigate('/step-3')", '/step-3')}>Push /step-3</button>
        <button type="button" className="btn small ghost" onClick={() => go("navigate('/done', { replace: true })", '/done', { replace: true })}>Replace with /done</button>
        <button type="button" className="btn small ghost" onClick={() => go('navigate(-1)', -1)}>navigate(-1)</button>
        <button type="button" className="btn small ghost" onClick={() => go('navigate(1)', 1)}>navigate(1)</button>
      </div>
    </div>
  );
}

function Demo04({ log }) {
  return (
    <Routes>
      <Route path="*" element={<NavigateControls log={log} />} />
    </Routes>
  );
}

const SOURCE_04 = `
const navigate = useNavigate();

navigate('/step-2');                    // push: adds a history entry
navigate('/done', { replace: true });   // replace: overwrites the current one
navigate(-1);                           // back
navigate(1);                            // forward

// Typical use: after a form submits
async function handleSubmit(e) {
  e.preventDefault();
  await save(form);
  navigate('/thanks', { replace: true });
}`;

/* ---------- 05 Nested routes & Outlet ---------- */
function SettingsLayout() {
  return (
    <div className="dash">
      <aside className="dash-side" aria-label="Settings">
        <strong>Settings</strong>
        <NavLink to="/settings" end>General</NavLink>
        <NavLink to="/settings/profile">Profile</NavLink>
        <NavLink to="/settings/security">Security</NavLink>
      </aside>
      <div className="dash-main"><Outlet /></div>
    </div>
  );
}

function Demo05() {
  return (
    <Routes>
      <Route path="/settings" element={<SettingsLayout />}>
        <Route index element={<div className="mini-page"><h3 className="mini-title">General</h3><p>Index route for /settings.</p></div>} />
        <Route path="profile" element={<div className="mini-page"><h3 className="mini-title">Profile</h3><p>/settings/profile</p></div>} />
        <Route path="security" element={<div className="mini-page"><h3 className="mini-title">Security</h3><p>/settings/security</p></div>} />
      </Route>
      <Route path="*" element={<Navigate to="/settings" replace />} />
    </Routes>
  );
}

const SOURCE_05 = `
<Route path="/settings" element={<SettingsLayout />}>
  <Route index element={<General />} />
  <Route path="profile" element={<Profile />} />
  <Route path="security" element={<Security />} />
</Route>

function SettingsLayout() {
  return (
    <div className="settings">
      <Sidebar />
      <Outlet />   {/* the matching child renders here */}
    </div>
  );
}`;

/* ---------- 06 useSearchParams ---------- */
const BOOKS = [
  { title: 'Eloquent JavaScript', topic: 'js', year: 2018 },
  { title: 'You Don\'t Know JS', topic: 'js', year: 2020 },
  { title: 'Learning React', topic: 'react', year: 2020 },
  { title: 'Road to React', topic: 'react', year: 2024 },
  { title: 'CSS in Depth', topic: 'css', year: 2024 },
];

function BookSearch({ log }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const sort = searchParams.get('sort') ?? 'title';

  // Keep every param, change one. Empty values are removed so the URL stays clean.
  function update(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next, { replace: key === 'q' }); // typing replaces, so Back isn't flooded
    log(`06 setSearchParams → ?${next.toString()}`);
  }

  const results = BOOKS
    .filter(book => book.title.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === 'year' ? b.year - a.year : a.title.localeCompare(b.title)));

  return (
    <div className="mini-page">
      <div className="row-2">
        <div className="field"><label htmlFor="d06-q">Search (?q=)</label><input className="input" id="d06-q" value={q} onChange={e => update('q', e.target.value)} /></div>
        <div className="field"><label htmlFor="d06-sort">Sort (?sort=)</label>
          <select className="select" id="d06-sort" value={sort} onChange={e => update('sort', e.target.value === 'title' ? '' : e.target.value)}>
            <option value="title">Title A–Z</option><option value="year">Newest first</option>
          </select>
        </div>
      </div>
      <ul className="list-plain">{results.map(book => <li key={book.title}>{book.title} <small className="hint">({book.year})</small></li>)}</ul>
      {results.length === 0 && <p className="hint">No books match.</p>}
    </div>
  );
}

function Demo06({ log }) {
  return <Routes><Route path="*" element={<BookSearch log={log} />} /></Routes>;
}

const SOURCE_06 = `
const [searchParams, setSearchParams] = useSearchParams();
const q = searchParams.get('q') ?? '';
const sort = searchParams.get('sort') ?? 'title';

function update(key, value) {
  const next = new URLSearchParams(searchParams);
  value ? next.set(key, value) : next.delete(key);
  setSearchParams(next);
}

// The URL is the state: /books?q=react&sort=year
// so the result can be bookmarked or shared.`;

/* ---------- 07 ProtectedRoute ---------- */
const AuthContext = createContext(null);

// Wraps private pages: logged out → redirect to /login and remember where we came from.
function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? '/dashboard';
  return (
    <div className="mini-page">
      <h3 className="mini-title">Log in</h3>
      <p>{location.state?.from ? <>You need to log in to see <code>{location.state.from}</code>.</> : 'Log in to continue.'}</p>
      <button type="button" className="btn small" style={{ justifySelf: 'start' }} onClick={() => { login('Ruziboy'); navigate(from, { replace: true }); }}>Log in as Ruziboy</button>
    </div>
  );
}

function AuthNav() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav className="mini-nav mini-header" aria-label="Auth demo">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/dashboard">Dashboard 🔒</NavLink>
      <NavLink to="/grades">Grades 🔒</NavLink>
      <span className="hint" style={{ marginLeft: 'auto' }}>{user ? `Signed in: ${user}` : 'Signed out'}</span>
      {user && <button type="button" className="btn small ghost" onClick={logout}>Log out</button>}
    </nav>
  );
}

function Demo07({ log }) {
  const [user, setUser] = useState(null);
  const auth = {
    user,
    login: name => { setUser(name); log(`07 login("${name}") → redirect back to the page you wanted`); },
    logout: () => { setUser(null); log('07 logout() → protected pages now redirect to /login'); },
  };
  return (
    <AuthContext.Provider value={auth}>
      <div className="mini-site">
        <AuthNav />
        <div className="mini-main">
          <Routes>
            <Route path="/" element={<div className="mini-page"><p>Public home page. Try a 🔒 page.</p></div>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<ProtectedRoute><div className="mini-page"><h3 className="mini-title">Dashboard</h3><p>Welcome back, {user}.</p></div></ProtectedRoute>} />
            <Route path="/grades" element={<ProtectedRoute><div className="mini-page"><h3 className="mini-title">Grades</h3><p>Web Programming: A</p></div></ProtectedRoute>} />
          </Routes>
        </div>
      </div>
    </AuthContext.Provider>
  );
}

const SOURCE_07 = `
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    // remember where the user wanted to go
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

<Route path="/dashboard" element={
  <ProtectedRoute><Dashboard /></ProtectedRoute>
} />

// LoginPage: send them back after logging in
const from = location.state?.from ?? '/dashboard';
login(user);
navigate(from, { replace: true });`;

/* ---------- Tabs ---------- */
const DEMOS = [
  { id: '01', label: '01 Setup & 404', title: 'Setup, Routes & a 404 Page', description: 'BrowserRouter wraps the app, Routes picks the first matching Route, and path="*" catches anything else.', Demo: Demo01, source: SOURCE_01, start: '/' },
  { id: '02', label: '02 Link vs NavLink', title: 'Link vs NavLink', description: 'Both navigate without a reload. NavLink also knows when it matches the current URL.', Demo: Demo02, source: SOURCE_02, start: '/blog' },
  { id: '03', label: '03 useParams', title: 'Dynamic Segments with useParams', description: 'A :productId segment matches any value, and useParams reads it back as a string.', Demo: Demo03, source: SOURCE_03, start: '/products/1' },
  { id: '04', label: '04 useNavigate', title: 'useNavigate: Push, Replace & Back', description: 'Navigate from code: push a new entry, replace the current one, or move through history.', Demo: Demo04, source: SOURCE_04, start: '/step-1' },
  { id: '05', label: '05 Nested Outlet', title: 'Nested Routes & Outlet', description: 'A parent layout route renders its matching child inside <Outlet />, with an index route as the default.', Demo: Demo05, source: SOURCE_05, start: '/settings' },
  { id: '06', label: '06 useSearchParams', title: 'Query Strings with useSearchParams', description: 'Keep search and sort in the URL (?q=&sort=) so results can be bookmarked and shared.', Demo: Demo06, source: SOURCE_06, start: '/books' },
  { id: '07', label: '07 ProtectedRoute', title: 'ProtectedRoute Auth Guard', description: 'Logged-out users are redirected to /login with <Navigate>, then sent back to the page they wanted.', Demo: Demo07, source: SOURCE_07, start: '/' },
];

export default function Task4RouterLab() {
  const [activeId, setActiveId] = useState('01');
  const { entries, log, clear } = useConsoleLog('Router Lab ready. Interact with any demo to inspect navigation events.');
  const demo = DEMOS.find(item => item.id === activeId);
  const { Demo } = demo;

  return (
    <>
      <Hero badge="Live Demos & Source · 01–07" title="React Router Interactive Lab (01–07)" subtitle="Seven core patterns, each running in its own demo browser next to the key source code" />
      <SubTabs label="Lab demos" tabs={DEMOS} active={activeId} onChange={id => { setActiveId(id); log(`Opened demo ${id}`); }} />
      <Card title={demo.title} description={demo.description}>
        <div className="grid-2">
          <div className="form">
            <p className="panel-label">Live Component</p>
            {/* key gives every demo a fresh router when switching tabs */}
            <BrowserFrame key={demo.id} label={`Demo ${demo.id}`} initialPath={demo.start} onNavigate={message => log(`${demo.id} Router ${message}`)}>
              <Demo log={log} />
            </BrowserFrame>
          </div>
          <div className="form">
            <p className="panel-label">Key Pattern Source</p>
            <CodeBlock code={demo.source} />
          </div>
        </div>
      </Card>
      <ConsoleLog entries={entries} onClear={clear} />
    </>
  );
}
