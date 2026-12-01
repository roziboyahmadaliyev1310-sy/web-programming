import { useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import Field, { a11yProps } from '../components/Field.jsx';

const STEPS = ['Personal Info', 'Account Setup', 'Preferences & Review'];
const INTERESTS = ['Frontend', 'Backend', 'Mobile', 'AI / ML', 'Design'];
const THEMES = ['Dark', 'Light', 'System'];

// All three steps share ONE state object, so going Back/Next never loses data.
const INITIAL = {
  name: '', email: '', phone: '',
  username: '', password: '', confirmPassword: '',
  newsletter: false, theme: 'Dark', interests: [],
};

// Derived validation: errors are COMPUTED from the data on every render, never stored in state.
function getStepErrors(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.name.trim()) errors.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address.';
    if (!/^[\d\s+()-]{7,}$/.test(data.phone.trim())) errors.phone = 'Enter a phone number (at least 7 digits).';
  }
  if (step === 1) {
    if (!/^[a-zA-Z0-9_]{3,}$/.test(data.username)) errors.username = 'Username needs 3+ letters, numbers or underscores.';
    if (data.password.length < 8) errors.password = 'Password must be at least 8 characters.';
    if (data.confirmPassword !== data.password || !data.confirmPassword) errors.confirmPassword = 'Passwords must match.';
  }
  return errors;
}

export default function Task2Wizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [payloadLog, setPayloadLog] = useState([]);

  const errors = getStepErrors(step, data);           // derived
  const stepIsValid = Object.keys(errors).length === 0; // derived
  const showError = name => (touched[name] ? errors[name] : undefined);

  // One handler: checkboxes use "checked", everything else uses "value".
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(e) {
    setTouched(prev => ({ ...prev, [e.target.name]: true }));
  }

  // Interest checkboxes add or remove a value from an array.
  function toggleInterest(e) {
    const { value, checked } = e.target;
    setData(prev => ({
      ...prev,
      interests: checked ? [...prev.interests, value] : prev.interests.filter(item => item !== value),
    }));
  }

  function goNext() {
    if (!stepIsValid) return;
    setStep(current => Math.min(current + 1, STEPS.length - 1));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (step !== STEPS.length - 1) return goNext(); // Enter on steps 1–2 moves forward
    // Never log a real password: mask it before showing the payload.
    const { confirmPassword: _confirm, ...rest } = data;
    const payload = { ...rest, password: '•'.repeat(data.password.length) };
    setPayloadLog(prev => [{ id: Date.now(), time: new Date().toLocaleTimeString(), payload }, ...prev]);
  }

  function restart() {
    setData(INITIAL);
    setTouched({});
    setStep(0);
  }

  const inputProps = name => ({
    className: 'input',
    name,
    value: data[name],
    onChange: handleChange,
    onBlur: handleBlur,
    ...a11yProps(name, showError(name)),
  });

  return (
    <>
      <Hero badge="Code Challenge · Slide 29" title="Task 2: Multi-Step Registration Wizard" subtitle="One state object across steps · derived per-step validation · accessible errors" />

      <Card highlight>
        <div className="form">
          <ol className="steps" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {STEPS.map((label, index) => (
              <li key={label} className={`step${index === step ? ' active' : ''}${index < step ? ' done' : ''}`} aria-current={index === step ? 'step' : undefined}>
                <span className="step-num">{index < step ? '✓' : index + 1}</span>{label}
              </li>
            ))}
          </ol>
          <div className="progress" role="progressbar" aria-label="Wizard progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
            <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>

          <form className="form" noValidate onSubmit={handleSubmit}>
            <h2 className="card-title">Step {step + 1}: {STEPS[step]}</h2>

            {step === 0 && (
              <>
                <Field id="name" label="Full name" required error={showError('name')}><input {...inputProps('name')} autoComplete="name" /></Field>
                <div className="row-2">
                  <Field id="email" label="Email" required error={showError('email')}><input {...inputProps('email')} type="email" autoComplete="email" /></Field>
                  <Field id="phone" label="Phone" required error={showError('phone')}><input {...inputProps('phone')} type="tel" autoComplete="tel" /></Field>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <Field id="username" label="Username" required error={showError('username')}><input {...inputProps('username')} autoComplete="username" /></Field>
                <div className="row-2">
                  <Field id="password" label="Password" required error={showError('password')} hint="At least 8 characters"><input {...inputProps('password')} {...a11yProps('password', showError('password'), true)} type="password" autoComplete="new-password" /></Field>
                  <Field id="confirmPassword" label="Confirm password" required error={showError('confirmPassword')}><input {...inputProps('confirmPassword')} type="password" autoComplete="new-password" /></Field>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <label className="choice" style={{ width: 'fit-content' }}>
                  <input type="checkbox" name="newsletter" checked={data.newsletter} onChange={handleChange} />
                  Send me the weekly newsletter
                </label>

                <fieldset className="field">
                  <legend>Theme</legend>
                  <div className="choice-row">
                    {THEMES.map(theme => (
                      <label key={theme} className="choice">
                        <input type="radio" name="theme" value={theme} checked={data.theme === theme} onChange={handleChange} />{theme}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="field">
                  <legend>Interests</legend>
                  <div className="choice-row">
                    {INTERESTS.map(interest => (
                      <label key={interest} className="choice">
                        <input type="checkbox" value={interest} checked={data.interests.includes(interest)} onChange={toggleInterest} />{interest}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="field">
                  <span className="label">Review</span>
                  <dl className="summary">
                    <dt>Name</dt><dd>{data.name}</dd>
                    <dt>Email</dt><dd>{data.email}</dd>
                    <dt>Phone</dt><dd>{data.phone}</dd>
                    <dt>Username</dt><dd>{data.username}</dd>
                    <dt>Password</dt><dd>{'•'.repeat(data.password.length)}</dd>
                    <dt>Newsletter</dt><dd>{data.newsletter ? 'Yes' : 'No'}</dd>
                    <dt>Theme</dt><dd>{data.theme}</dd>
                    <dt>Interests</dt><dd>{data.interests.join(', ') || 'None chosen'}</dd>
                  </dl>
                </div>
              </>
            )}

            <div className="btn-row">
              <button type="button" className="btn ghost" disabled={step === 0} onClick={() => setStep(current => current - 1)}>← Back</button>
              {step < STEPS.length - 1
                ? <button type="button" className="btn" disabled={!stepIsValid} onClick={goNext}>Next →</button>
                : <button type="submit" className="btn">Submit registration</button>}
              {step < STEPS.length - 1 && !stepIsValid && <span className="hint">Fill in this step to continue.</span>}
              {payloadLog.length > 0 && <button type="button" className="btn ghost small" onClick={restart}>Start over</button>}
            </div>
          </form>
        </div>
      </Card>

      <Card title="Submit Payload Log" description="Each submission is logged here. The password is masked.">
        {payloadLog.length === 0
          ? <p className="hint">Nothing submitted yet. Finish all three steps and press Submit.</p>
          : payloadLog.map(entry => (
            <div key={entry.id} className="form" style={{ marginBottom: 12 }}>
              <span className="counter">[{entry.time}] POST /api/register</span>
              <pre className="payload">{JSON.stringify(entry.payload, null, 2)}</pre>
            </div>
          ))}
      </Card>
    </>
  );
}
