import { useRef, useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import ConsoleLog from '../components/ConsoleLog.jsx';

/* Every demo receives log(message) as a prop and reports what it does to the Console Event Log. */

/* ---------- 01 Controlled vs Uncontrolled ---------- */
function Demo01({ log }) {
  const [text, setText] = useState('');
  const uncontrolledRef = useRef(null);
  const [readValue, setReadValue] = useState('');

  return (
    <>
      <div className="demo-box">
        <h4>1. Controlled input</h4>
        <input className="input" aria-label="Controlled input" value={text} placeholder="Type here" onChange={e => { setText(e.target.value); log(`01 controlled onChange → state = "${e.target.value}"`); }} />
        <span className="state-readout">state = "{text}"</span>
      </div>
      <div className="demo-box">
        <h4>2. value with NO onChange (stuck)</h4>
        {/* React keeps resetting this to the same value, so typing does nothing. */}
        <input className="input" aria-label="Stuck controlled input" value="I cannot be edited" onKeyDown={e => log(`01 stuck input: pressed "${e.key}" but value never changes (no onChange)`)} />
        <span className="hint">Try typing. React also warns about this in the browser console.</span>
      </div>
      <div className="demo-box">
        <h4>3. Uncontrolled input (defaultValue + ref)</h4>
        <input className="input" aria-label="Uncontrolled input" ref={uncontrolledRef} defaultValue="Edit me, React is not watching" />
        <div className="btn-row">
          <button type="button" className="btn small" onClick={() => { const value = uncontrolledRef.current.value; setReadValue(value); log(`01 uncontrolled: read from DOM via ref → "${value}"`); }}>Read value (ref)</button>
        </div>
        <span className="state-readout">read from DOM: "{readValue}"</span>
      </div>
    </>
  );
}

const SOURCE_01 = `
// Controlled: React state is the source of truth
const [text, setText] = useState('');
<input value={text} onChange={e => setText(e.target.value)} />

// Stuck: value without onChange is read-only
<input value="I cannot be edited" />

// Uncontrolled: the DOM owns the value, read it with a ref
const inputRef = useRef(null);
<input ref={inputRef} defaultValue="Edit me" />
<button onClick={() => alert(inputRef.current.value)}>
  Read value (ref)
</button>`;

/* ---------- 02 SearchBar pattern ---------- */
const COURSES = ['React Forms', 'React Effects', 'React State', 'CSS Grid', 'CSS Flexbox', 'JavaScript Fetch', 'Accessibility Basics', 'Node.js Intro', 'Git & GitHub'];

// Child: gets the query and a callback through props, owns no state.
function SearchBar({ query, onQueryChange }) {
  return <input className="input" type="search" aria-label="Search courses" placeholder="Search courses…" value={query} onChange={e => onQueryChange(e.target.value)} />;
}

function Demo02({ log }) {
  const [query, setQuery] = useState(''); // lifted to the parent
  const results = COURSES.filter(course => course.toLowerCase().includes(query.trim().toLowerCase())); // derived

  return (
    <div className="demo-box">
      <SearchBar query={query} onQueryChange={value => { setQuery(value); log(`02 SearchBar → parent query = "${value}"`); }} />
      <span className="state-readout">{results.length} of {COURSES.length} match</span>
      <ul className="list-plain">
        {results.map(course => <li key={course}>{course}</li>)}
        {results.length === 0 && <li style={{ color: 'var(--muted)' }}>No matches</li>}
      </ul>
    </div>
  );
}

const SOURCE_02 = `
function SearchBar({ query, onQueryChange }) {
  return (
    <input
      value={query}
      onChange={e => onQueryChange(e.target.value)}
    />
  );
}

function CourseSearch() {
  const [query, setQuery] = useState('');   // lifted state
  const results = COURSES.filter(c =>       // derived, not stored
    c.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <SearchBar query={query} onQueryChange={setQuery} />
      <ul>{results.map(c => <li key={c}>{c}</li>)}</ul>
    </>
  );
}`;

/* ---------- 03 select / textarea / checkbox / radio ---------- */
function Demo03({ log }) {
  const [major, setMajor] = useState('React');
  const [notes, setNotes] = useState('');
  const [agree, setAgree] = useState(false);
  const [level, setLevel] = useState('beginner');

  return (
    <div className="demo-box">
      <div className="field">
        <label htmlFor="d03-select">Favourite topic (select)</label>
        <select className="select" id="d03-select" value={major} onChange={e => { setMajor(e.target.value); log(`03 select value = "${e.target.value}"`); }}>
          {['React', 'CSS', 'JavaScript', 'Node.js'].map(option => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="d03-textarea">Notes (textarea)</label>
        <textarea className="textarea" id="d03-textarea" value={notes} onChange={e => { setNotes(e.target.value); log(`03 textarea length = ${e.target.value.length}`); }} />
      </div>
      <label className="choice" style={{ width: 'fit-content' }}>
        <input type="checkbox" checked={agree} onChange={e => { setAgree(e.target.checked); log(`03 checkbox checked = ${e.target.checked}`); }} />
        I agree (checkbox)
      </label>
      <fieldset className="field">
        <legend>Level (radio)</legend>
        <div className="choice-row">
          {['beginner', 'intermediate', 'advanced'].map(option => (
            <label key={option} className="choice">
              <input type="radio" name="d03-level" value={option} checked={level === option} onChange={e => { setLevel(e.target.value); log(`03 radio level = "${e.target.value}"`); }} />{option}
            </label>
          ))}
        </div>
      </fieldset>
      <pre className="payload">{JSON.stringify({ major, notes, agree, level }, null, 2)}</pre>
    </div>
  );
}

const SOURCE_03 = `
<select value={major} onChange={e => setMajor(e.target.value)}>
  <option>React</option>
  <option>CSS</option>
</select>

<textarea value={notes} onChange={e => setNotes(e.target.value)} />

<input type="checkbox"
  checked={agree}                         // checked, not value
  onChange={e => setAgree(e.target.checked)} />

<input type="radio" name="level" value="beginner"
  checked={level === 'beginner'}          // compare with state
  onChange={e => setLevel(e.target.value)} />`;

/* ---------- 04 One handler for all fields ---------- */
function Demo04({ log }) {
  const [form, setForm] = useState({ username: '', role: 'student', subscribe: false });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setForm(prev => ({ ...prev, [name]: nextValue })); // computed key
    log(`04 handleChange: [${name}] = ${JSON.stringify(nextValue)}`);
  }

  return (
    <div className="demo-box">
      <div className="field"><label htmlFor="d04-username">Username</label><input className="input" id="d04-username" name="username" value={form.username} onChange={handleChange} /></div>
      <div className="field">
        <label htmlFor="d04-role">Role</label>
        <select className="select" id="d04-role" name="role" value={form.role} onChange={handleChange}>
          <option value="student">Student</option><option value="ta">Teaching assistant</option><option value="professor">Professor</option>
        </select>
      </div>
      <label className="choice" style={{ width: 'fit-content' }}><input type="checkbox" name="subscribe" checked={form.subscribe} onChange={handleChange} />Subscribe</label>
      <pre className="payload">form = {JSON.stringify(form, null, 2)}</pre>
    </div>
  );
}

const SOURCE_04 = `
const [form, setForm] = useState({
  username: '', role: 'student', subscribe: false,
});

function handleChange(e) {
  const { name, value, type, checked } = e.target;
  setForm(prev => ({
    ...prev,                                     // keep other fields
    [name]: type === 'checkbox' ? checked : value, // computed key
  }));
}

<input  name="username"  value={form.username}   onChange={handleChange} />
<select name="role"      value={form.role}       onChange={handleChange} />
<input  name="subscribe" type="checkbox"
        checked={form.subscribe}                 onChange={handleChange} />`;

/* ---------- 05 Form submit & status ---------- */
// Pretend server: answers after 1.5 seconds.
function fakeLoginApi(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'test@test.com' && password === '123456') resolve({ token: 'abc123' });
      else reject(new Error('Invalid email or password.'));
    }, 1500);
  });
}

function Demo05({ log }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault(); // no page reload
    log('05 onSubmit → e.preventDefault(), status = "loading"');
    setStatus('loading');
    setMessage('');
    try {
      const result = await fakeLoginApi(credentials.email, credentials.password);
      setStatus('success');
      setMessage(`Logged in. Token: ${result.token}`);
      log('05 API resolved → status = "success"');
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
      log(`05 API rejected → status = "error" (${error.message})`);
    }
  }

  return (
    <form className="demo-box" onSubmit={handleSubmit} noValidate>
      <p className="hint">Use <code>test@test.com</code> / <code>123456</code> to succeed.</p>
      <div className="field"><label htmlFor="d05-email">Email</label><input className="input" id="d05-email" name="email" type="email" value={credentials.email} onChange={handleChange} disabled={status === 'loading'} /></div>
      <div className="field"><label htmlFor="d05-password">Password</label><input className="input" id="d05-password" name="password" type="password" value={credentials.password} onChange={handleChange} disabled={status === 'loading'} /></div>
      <div className="btn-row">
        <button type="submit" className="btn" disabled={status === 'loading'}>{status === 'loading' ? 'Logging in…' : 'Log in'}</button>
        <span className="state-readout">status = "{status}"</span>
      </div>
      {status === 'success' && <p className="alert success" role="status">{message}</p>}
      {status === 'error' && <p className="alert error" role="alert">{message}</p>}
    </form>
  );
}

const SOURCE_05 = `
const [status, setStatus] = useState('idle'); // idle | loading | success | error

async function handleSubmit(e) {
  e.preventDefault();               // stop the page reload
  setStatus('loading');
  try {
    await fakeLoginApi(email, password); // setTimeout 1.5s
    setStatus('success');
  } catch (err) {
    setStatus('error');
  }
}

<form onSubmit={handleSubmit}>
  ...
  <button disabled={status === 'loading'}>
    {status === 'loading' ? 'Logging in…' : 'Log in'}
  </button>
</form>`;

/* ---------- 06 Client validation ---------- */
function validateSignup(values) {
  const errors = {};
  if (!values.username.trim()) errors.username = 'Username is required.';
  else if (values.username.length < 3) errors.username = 'At least 3 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email.';
  if (Number(values.age) < 13 || !values.age) errors.age = 'You must be 13 or older.';
  return errors;
}

function Demo06({ log }) {
  const [values, setValues] = useState({ username: '', email: '', age: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    setSuccess(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateSignup(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      log(`06 validate() → ${Object.keys(nextErrors).length} error(s): ${Object.keys(nextErrors).join(', ')}. Returned early.`);
      return; // return early
    }
    setSuccess(true);
    log('06 validate() → no errors, form submitted');
  }

  const fields = [
    { name: 'username', label: 'Username' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'age', label: 'Age', type: 'number' },
  ];

  return (
    <form className="demo-box" onSubmit={handleSubmit} noValidate>
      {fields.map(({ name, label, type = 'text' }) => (
        <div className="field" key={name}>
          <label htmlFor={`d06-${name}`}>{label}</label>
          <input className="input" id={`d06-${name}`} name={name} type={type} value={values[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} />
          {errors[name] && <span className="error">{errors[name]}</span>}
        </div>
      ))}
      <div className="btn-row"><button type="submit" className="btn">Sign up</button></div>
      {success && <p className="alert success" role="status">Valid! Form submitted.</p>}
      <span className="state-readout">errors = {JSON.stringify(errors)}</span>
    </form>
  );
}

const SOURCE_06 = `
function validate(values) {
  const errors = {};
  if (!values.username.trim()) errors.username = 'Required';
  if (!/^\\S+@\\S+\\.\\S+$/.test(values.email)) errors.email = 'Invalid';
  if (Number(values.age) < 13) errors.age = 'Must be 13+';
  return errors;
}

function handleSubmit(e) {
  e.preventDefault();
  const errors = validate(values);
  setErrors(errors);
  if (Object.keys(errors).length > 0) return; // return early
  submit(values);
}

{errors.email && <span className="error">{errors.email}</span>}`;

/* ---------- 07 useRef focus & file input ---------- */
function Demo07({ log }) {
  const nameRef = useRef(null);
  const fileRef = useRef(null);
  const [fileInfo, setFileInfo] = useState(null);

  function readFile() {
    const file = fileRef.current.files[0]; // read straight from the DOM element
    if (!file) {
      setFileInfo(null);
      log('07 fileRef.current.files[0] → no file chosen');
      return;
    }
    const info = { name: file.name, size: `${(file.size / 1024).toFixed(1)} KB`, type: file.type || 'unknown' };
    setFileInfo(info);
    log(`07 fileRef.current.files[0] → ${info.name} (${info.size})`);
  }

  return (
    <>
      <div className="demo-box">
        <h4>Focus with a ref</h4>
        <input className="input" ref={nameRef} aria-label="Name to focus" placeholder="I get focused by the button" />
        <div className="btn-row"><button type="button" className="btn small" onClick={() => { nameRef.current.focus(); log('07 nameRef.current.focus()'); }}>Focus input</button></div>
      </div>
      <div className="demo-box">
        <h4>File input through a ref</h4>
        <input ref={fileRef} type="file" aria-label="Choose a file" onChange={readFile} />
        {fileInfo
          ? <span className="state-readout">name: {fileInfo.name} · size: {fileInfo.size} · type: {fileInfo.type}</span>
          : <span className="hint">Choose any file; nothing is uploaded.</span>}
      </div>
    </>
  );
}

const SOURCE_07 = `
const nameRef = useRef(null);
const fileRef = useRef(null);

<input ref={nameRef} />
<button onClick={() => nameRef.current.focus()}>
  Focus input
</button>

// File inputs are uncontrolled: read them through the ref
<input type="file" ref={fileRef} onChange={() => {
  const file = fileRef.current.files[0];
  console.log(file.name, file.size);
}} />`;

/* ---------- 09 Accessible forms ---------- */
function Demo09({ log }) {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const error = touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email, like name@example.com.' : '';

  return (
    <div className="demo-box">
      <div className="field">
        <label htmlFor="d09-email">Email address</label>
        <input
          className="input"
          id="d09-email"
          type="email"
          value={email}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'd09-email-hint d09-email-error' : 'd09-email-hint'}
          onChange={e => setEmail(e.target.value)}
          onBlur={() => { setTouched(true); log(`09 onBlur → aria-invalid=${!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}`); }}
        />
        <span className="hint" id="d09-email-hint">We only use this to send your grade.</span>
        {error && <span className="error" id="d09-email-error" role="alert">{error}</span>}
      </div>
      <span className="state-readout">aria-invalid = {String(Boolean(error))} · aria-describedby = "{error ? 'd09-email-hint d09-email-error' : 'd09-email-hint'}"</span>
    </div>
  );
}

const SOURCE_09 = `
<label htmlFor="email">Email address</label>
<input
  id="email"
  aria-invalid={Boolean(error)}
  aria-describedby={error ? 'email-hint email-error' : 'email-hint'}
/>
<span id="email-hint">We only use this to send your grade.</span>
{error && (
  <span id="email-error" role="alert">   {/* announced right away */}
    {error}
  </span>
)}`;

/* ---------- 11 Common mistakes ---------- */
const MISTAKES = [
  {
    title: 'Missing onChange',
    why: 'value without onChange makes the input read-only.',
    wrong: `<input value={name} />`,
    right: `<input value={name}\n  onChange={e => setName(e.target.value)} />`,
  },
  {
    title: 'Mutating state directly',
    why: 'React compares references; changing the same object does not trigger a re-render.',
    wrong: `form.email = e.target.value;\nsetForm(form);`,
    right: `setForm(prev => ({\n  ...prev, email: e.target.value,\n}));`,
  },
  {
    title: 'setForm without spreading prev',
    why: 'Replacing the whole object deletes every other field.',
    wrong: `setForm({ email: e.target.value });\n// name and password are gone`,
    right: `setForm(prev => ({\n  ...prev,\n  email: e.target.value,\n}));`,
  },
  {
    title: 'value={undefined} → controlled',
    why: 'Starting at undefined makes the input uncontrolled, then it switches to controlled. React warns.',
    wrong: `const [form, setForm] = useState({});\n<input value={form.name} ... />`,
    right: `const [form, setForm] = useState({ name: '' });\n<input value={form.name} ... />`,
  },
  {
    title: 'Forgetting preventDefault',
    why: 'The browser reloads the page and all state is lost.',
    wrong: `function handleSubmit() {\n  sendData(form);\n}`,
    right: `function handleSubmit(e) {\n  e.preventDefault();\n  sendData(form);\n}`,
  },
];

function Demo11({ log }) {
  return (
    <div className="form">
      {MISTAKES.map(mistake => (
        <div className="mistake" key={mistake.title}>
          <h4>{mistake.title}</h4>
          <p>{mistake.why}</p>
          <div className="wrong-right">
            <div><p className="label-wrong">✗ WRONG</p><pre className="code">{mistake.wrong}</pre></div>
            <div><p className="label-right">✓ RIGHT</p><pre className="code">{mistake.right}</pre></div>
          </div>
        </div>
      ))}
      <div className="btn-row"><button type="button" className="btn small ghost" onClick={() => log('11 Reviewed the 5 common mistakes')}>Mark as reviewed</button></div>
    </div>
  );
}

const SOURCE_11 = `
// The fixes in one place
const [form, setForm] = useState({ name: '', email: '' }); // no undefined

function handleChange(e) {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, [name]: value }));         // spread, never mutate
}

function handleSubmit(e) {
  e.preventDefault();                                     // no reload
}

<input name="email" value={form.email} onChange={handleChange} />`;

/* ---------- Tab list ---------- */
const DEMOS = [
  { id: '01', label: '01 Controlled vs Uncontrolled', title: 'Controlled vs Uncontrolled Inputs', description: 'React state as the source of truth, a stuck input with no onChange, and an uncontrolled input read through a ref.', Demo: Demo01, source: SOURCE_01 },
  { id: '02', label: '02 SearchBar Pattern', title: 'SearchBar Pattern', description: 'The parent owns the query; the SearchBar reports changes through a callback prop and the list is filtered live.', Demo: Demo02, source: SOURCE_02 },
  { id: '03', label: '03 Select/Textarea/Checkbox/Radio', title: 'Select, Textarea, Checkbox & Radio', description: 'Each control type wired to state, with the current values shown live.', Demo: Demo03, source: SOURCE_03 },
  { id: '04', label: '04 One Handler for All Fields', title: 'One Handler for All Fields', description: 'A single handleChange uses [name] and switches between checked and value by input type.', Demo: Demo04, source: SOURCE_04 },
  { id: '05', label: '05 Form Submit & Status', title: 'Form Submit & Status', description: 'A LoginForm calling a simulated API with idle / loading / success / error status.', Demo: Demo05, source: SOURCE_05 },
  { id: '06', label: '06 Client Validation', title: 'Client Validation', description: 'validate() returns an errors object; setErrors stores it and the submit returns early.', Demo: Demo06, source: SOURCE_06 },
  { id: '07', label: '07 useRef Focus & File Input', title: 'useRef: Focus & File Input', description: 'Focus an input from a button and read a chosen file\'s name and size through a ref.', Demo: Demo07, source: SOURCE_07 },
  { id: '09', label: '09 Accessible Forms (ARIA)', title: 'Accessible Forms (ARIA)', description: 'Labels, aria-invalid, aria-describedby and role="alert" working together.', Demo: Demo09, source: SOURCE_09 },
  { id: '11', label: '11 Common Mistakes', title: 'Common Mistakes', description: 'Wrong vs right, side by side, for the five most common form bugs.', Demo: Demo11, source: SOURCE_11 },
];

const INITIAL_LOG = 'Lab ready. Interact with any demo to inspect events.';

function timeNow() {
  return new Date().toLocaleTimeString([], { hour12: false });
}

export default function Task5Lab() {
  const [activeId, setActiveId] = useState('01');
  const [entries, setEntries] = useState(() => [{ id: 0, time: timeNow(), message: INITIAL_LOG }]);
  const nextId = useRef(1); // a counter that should not cause re-renders

  // Lifted state: every demo writes to the same console through this function.
  function log(message) {
    const id = nextId.current++;
    setEntries(prev => [...prev.slice(-199), { id, time: timeNow(), message }]);
  }

  const demo = DEMOS.find(item => item.id === activeId);
  const { Demo } = demo;

  return (
    <>
      <Hero badge="Live Demos & Source · 01–11" title="React Forms Interactive Lab (01–11)" subtitle="Live Lecture Demos & Source Code Explorer — Simulated Login API, Validation, useRef & Mistakes" />

      <div className="subtabs" role="tablist" aria-label="Lab demos">
        {DEMOS.map(item => (
          <button key={item.id} type="button" role="tab" id={`lab-tab-${item.id}`} aria-controls="lab-panel" aria-selected={item.id === activeId} className="subtab" onClick={() => { setActiveId(item.id); log(`Opened demo ${item.label}`); }}>
            {item.label}
          </button>
        ))}
      </div>

      <Card as="section" title={demo.title} description={demo.description}>
        <div className="grid-2" role="tabpanel" id="lab-panel" aria-labelledby={`lab-tab-${demo.id}`}>
          <div className="form">
            <p className="panel-label">Live Component</p>
            {/* key resets the demo's state when switching tabs */}
            <Demo key={demo.id} log={log} />
          </div>
          <div className="form">
            <p className="panel-label">Key Pattern Source</p>
            <CodeBlock code={demo.source} />
          </div>
        </div>
      </Card>

      <ConsoleLog entries={entries} onClear={() => setEntries([{ id: nextId.current++, time: timeNow(), message: 'Console cleared.' }])} />
    </>
  );
}
