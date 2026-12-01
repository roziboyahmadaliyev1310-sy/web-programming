import { useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import Field, { a11yProps } from '../components/Field.jsx';
import CharCounter from '../components/CharCounter.jsx';

/* ---------- Exercise 1: live character counter ---------- */
function BioCounter() {
  const MAX = 200;
  const [bio, setBio] = useState('');
  return (
    <Card badge="Exercise 1" title="Bio character counter" description="The count is derived from state: bio.length, recalculated on every render.">
      <div className="field">
        <label htmlFor="ex1-bio">Bio</label>
        <textarea className="textarea" id="ex1-bio" maxLength={MAX} value={bio} onChange={e => setBio(e.target.value)} aria-describedby="ex1-count" />
        <CharCounter id="ex1-count" length={bio.length} max={MAX} showRemaining />
      </div>
    </Card>
  );
}

/* ---------- Exercise 2: contact form with field-level validation ---------- */
const EMPTY_CONTACT = { name: '', email: '', message: '' };

function validateField(name, value) {
  if (name === 'name' && !value.trim()) return 'Name is required.';
  if (name === 'email') {
    if (!value.trim()) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
  }
  if (name === 'message' && value.trim().length < 10) return 'Message must be at least 10 characters.';
  return '';
}

function ContactForm() {
  const [form, setForm] = useState(EMPTY_CONTACT);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setSent(false);
    // Once a field shows an error, re-check it while the user types.
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  }

  // Field-level validation: check one field when the user leaves it.
  function handleBlur(e) {
    const { name, value } = e.target;
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = Object.fromEntries(Object.keys(form).map(name => [name, validateField(name, form[name])]));
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    setSent(true);
    setForm(EMPTY_CONTACT);
  }

  function handleReset() {
    setForm(EMPTY_CONTACT); // clear values
    setErrors({});          // and clear errors
    setSent(false);
  }

  const props = name => ({ className: 'input', name, value: form[name], onChange: handleChange, onBlur: handleBlur, ...a11yProps(`ex2-${name}`, errors[name]) });

  return (
    <Card badge="Exercise 2" title="Contact form" description="Errors appear when you leave a field and when you submit. Reset clears values and errors.">
      <form className="form" noValidate onSubmit={handleSubmit}>
        <div className="row-2">
          <Field id="ex2-name" label="Name" required error={errors.name}><input {...props('name')} /></Field>
          <Field id="ex2-email" label="Email" required error={errors.email}><input {...props('email')} type="email" /></Field>
        </div>
        <Field id="ex2-message" label="Message" required error={errors.message}>
          <textarea {...props('message')} className="textarea" />
        </Field>
        <div className="btn-row">
          <button type="submit" className="btn">Send message</button>
          <button type="button" className="btn ghost" onClick={handleReset}>Reset</button>
        </div>
        {sent && <p className="alert success" role="status">Message sent (practice only, nothing left this page).</p>}
      </form>
    </Card>
  );
}

/* ---------- Exercise 3: checkbox picker, max 3 ---------- */
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git'];
const MAX_SKILLS = 3;

function SkillPicker() {
  const [selected, setSelected] = useState([]);
  const atLimit = selected.length >= MAX_SKILLS; // derived

  function toggle(e) {
    const { value, checked } = e.target;
    setSelected(prev => (checked ? [...prev, value] : prev.filter(skill => skill !== value)));
  }

  return (
    <Card badge="Exercise 3" title="Pick your top 3 skills" description="Multiple checkboxes store an array. When 3 are picked, the rest are disabled.">
      <fieldset className="field" aria-describedby="ex3-status">
        <legend>Skills ({selected.length} / {MAX_SKILLS})</legend>
        <div className="choice-row">
          {SKILLS.map(skill => {
            const isChecked = selected.includes(skill);
            return (
              <label key={skill} className="choice">
                <input type="checkbox" value={skill} checked={isChecked} disabled={atLimit && !isChecked} onChange={toggle} />
                {skill}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div id="ex3-status" style={{ marginTop: 14 }}>
        {atLimit
          ? <p className="alert warning" role="alert">You've picked the maximum of 3 skills. Uncheck one to choose another.</p>
          : <p className="hint">Selected: {selected.join(', ') || 'none yet'}</p>}
      </div>
    </Card>
  );
}

export default function Task3StudyGuide() {
  return (
    <>
      <Hero badge="Study Guide · Exercises 1–3" title="Task 3: Study Guide Practice Exercises" subtitle="Live counter · field-level validation & reset · checkbox arrays with a limit" />
      <BioCounter />
      <ContactForm />
      <SkillPicker />
    </>
  );
}
