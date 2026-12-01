import { useRef, useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { ChoicePill, FieldError, SuccessMessage } from './FormParts.jsx';
import { firstInvalid, initials, isEmail, isValidPassword, isValidUsername, registrationStepValid } from '../formUtils.js';
import source from './MultiStepRegistration.jsx?raw';
import utilsSource from '../formUtils.js?raw';

const stepNames = ['Identity', 'Account', 'Access'];

export default function MultiStepRegistration() {
  const [step, setStep] = useState(0);
  const [identity, setIdentity] = useState({ name: '', email: '' });
  const [account, setAccount] = useState({ username: '', password: '', confirm: '' });
  const [role, setRole] = useState('Student');
  const [newsletter, setNewsletter] = useState(false);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [complete, setComplete] = useState(false);
  const formRef = useRef(null);

  const errors = {
    name: !identity.name.trim() ? 'Enter your name.' : '',
    email: !identity.email.trim() ? 'Enter your email.' : !isEmail(identity.email) ? 'Enter a valid email address.' : '',
    username: !isValidUsername(account.username) ? 'Use 3–20 letters, numbers, or underscores.' : '',
    password: !isValidPassword(account.password) ? 'Password must be at least 8 characters.' : '',
    confirm: account.confirm !== account.password ? 'Passwords must match.' : '',
  };
  const currentFields = step === 0 ? ['name', 'email'] : step === 1 ? ['username', 'password', 'confirm'] : [];
  const stepValid = currentFields.every(field => !errors[field]) && registrationStepValid(step, identity, account, role);
  const show = key => (touched[key] || attempted) && errors[key];

  function updateIdentity(event) {
    const { name, value } = event.target;
    setIdentity(current => ({ ...current, [name]: value }));
    setComplete(false);
  }
  function updateAccount(event) {
    const { name, value } = event.target;
    setAccount(current => ({ ...current, [name]: value }));
    setComplete(false);
  }

  function submitStep(event) {
    event.preventDefault();
    setAttempted(true);
    if (step < 2) {
      if (!stepValid) { firstInvalid(formRef); return; }
      setStep(current => current + 1);
      setAttempted(false);
      return;
    }
    setComplete(true);
    setAccount(current => ({ ...current, password: '', confirm: '' }));
    setAttempted(false);
  }

  function back() {
    setAttempted(false);
    setStep(current => Math.max(current - 1, 0));
  }

  return <ScreenFrame title="Multi-Step Registration" description="A three-step account practice flow with a live campus pass preview." sourceFiles={[{ label: 'MultiStepRegistration.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="registration-layout">
      <div className="registration-main demo-card">
        <div className="steps-progress"><div className="steps-line"><span style={{ width: `${(step + (complete ? 1 : 0)) / 3 * 100}%` }} /></div><div className="step-labels">{stepNames.map((label, index) => <div className={`step-label${index < step || complete ? ' done' : ''}${index === step && !complete ? ' current' : ''}`} key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong></div>)}</div><p className="step-count">Step {complete ? 3 : step + 1} of 3</p></div>
        {complete ? <div className="completion-view"><SuccessMessage title="Registration complete">Your practice registration is ready. This role grants no real permissions.</SuccessMessage><div className="review-card"><p className="section-kicker">REVIEW</p><dl><div><dt>Name</dt><dd>{identity.name.trim()}</dd></div><div><dt>Email</dt><dd>{identity.email}</dd></div><div><dt>Username</dt><dd>{account.username}</dd></div><div><dt>Access role</dt><dd>{role}</dd></div><div><dt>Newsletter</dt><dd>{newsletter ? 'Subscribed' : 'Not subscribed'}</dd></div></dl><button type="button" className="button secondary" onClick={() => setComplete(false)}>Edit registration</button></div></div> : <form ref={formRef} noValidate onSubmit={submitStep} className="practice-form registration-form">
          {step === 0 && <>
            <div className="step-intro"><span className="number-stamp">01</span><div><h3>Identity</h3><p className="helper-copy">Let’s start with your name and school email.</p></div></div>
            <div className="form-field"><label htmlFor="reg-name">Name <span className="required-mark">*</span></label><input autoFocus id="reg-name" name="name" value={identity.name} onChange={updateIdentity} onBlur={() => setTouched(current => ({ ...current, name: true }))} aria-invalid={Boolean(show('name'))} aria-describedby={show('name') ? 'reg-name-error' : undefined} placeholder="Your full name" autoComplete="name" /><FieldError id="reg-name-error">{show('name')}</FieldError></div>
            <div className="form-field"><label htmlFor="reg-email">Email <span className="required-mark">*</span></label><input id="reg-email" name="email" type="email" value={identity.email} onChange={updateIdentity} onBlur={() => setTouched(current => ({ ...current, email: true }))} aria-invalid={Boolean(show('email'))} aria-describedby={show('email') ? 'reg-email-error' : undefined} placeholder="you@campus.edu" autoComplete="email" /><FieldError id="reg-email-error">{show('email')}</FieldError></div>
          </>}
          {step === 1 && <>
            <div className="step-intro"><span className="number-stamp">02</span><div><h3>Account</h3><p className="helper-copy">Choose account details for your campus pass.</p></div></div>
            <div className="form-field"><label htmlFor="reg-username">Username <span className="required-mark">*</span></label><input autoFocus id="reg-username" name="username" value={account.username} onChange={updateAccount} onBlur={() => setTouched(current => ({ ...current, username: true }))} aria-invalid={Boolean(show('username'))} aria-describedby={show('username') ? 'reg-username-error' : 'reg-username-help'} autoComplete="username" /><span className="helper-copy" id="reg-username-help">3–20 letters, numbers, or underscores.</span><FieldError id="reg-username-error">{show('username')}</FieldError></div>
            <div className="form-field"><label htmlFor="reg-password">Password <span className="required-mark">*</span></label><input id="reg-password" name="password" type="password" value={account.password} onChange={updateAccount} onBlur={() => setTouched(current => ({ ...current, password: true }))} aria-invalid={Boolean(show('password'))} aria-describedby={show('password') ? 'reg-password-error' : 'reg-password-help'} autoComplete="new-password" /><span className="helper-copy" id="reg-password-help">At least 8 characters.</span><FieldError id="reg-password-error">{show('password')}</FieldError></div>
            <div className="form-field"><label htmlFor="reg-confirm">Confirm password <span className="required-mark">*</span></label><input id="reg-confirm" name="confirm" type="password" value={account.confirm} onChange={updateAccount} onBlur={() => setTouched(current => ({ ...current, confirm: true }))} aria-invalid={Boolean(show('confirm'))} aria-describedby={show('confirm') ? 'reg-confirm-error' : undefined} autoComplete="new-password" /><FieldError id="reg-confirm-error">{show('confirm')}</FieldError></div>
          </>}
          {step === 2 && <>
            <div className="step-intro"><span className="number-stamp">03</span><div><h3>Access</h3><p className="helper-copy">Choose a practice role and optional updates.</p></div></div>
            <fieldset className="choice-fieldset"><legend>Access role</legend><div className="choice-grid"><ChoicePill type="radio" name="access-role" value="Student" checked={role === 'Student'} onChange={event => setRole(event.target.value)}>Student</ChoicePill><ChoicePill type="radio" name="access-role" value="Teaching Assistant" checked={role === 'Teaching Assistant'} onChange={event => setRole(event.target.value)}>Teaching Assistant</ChoicePill></div></fieldset>
            <label className="switch-card"><input type="checkbox" checked={newsletter} onChange={event => setNewsletter(event.target.checked)} /><span className="switch-visual" aria-hidden="true" /><span><strong>Campus newsletter</strong><small>Receive practice updates in this demo.</small></span></label>
            <p className="warning-note"><span aria-hidden="true">!</span>This is a front-end practice form. The selected role grants no real permissions.</p>
          </>}
          <div className="form-actions">{step > 0 && <button className="button secondary" type="button" onClick={back}>← Back</button>}<button className="button primary shine-button" type="submit" disabled={step < 2 && !stepValid}>{step < 2 ? 'Next step →' : 'Complete registration'}</button></div>
        </form>}
      </div>
      <aside className="campus-pass"><span className="pass-reflection" aria-hidden="true" /><div className="pass-brand"><span>✳</span><div><strong>RUZIBOY LAB</strong><small>CAMPUS PASS</small></div><i>PREVIEW</i></div><div className="pass-student"><span className="pass-initials">{initials(identity.name)}</span><div><strong>{identity.name.trim() || 'Your name'}</strong><span>{account.username ? `@${account.username}` : 'Username pending'}</span></div></div><div className="pass-divider" /><div className="pass-meta"><div><small>ACCESS ROLE</small><strong>{role}</strong></div><div><small>NEWSLETTER</small><strong>{newsletter ? 'Subscribed' : 'Off'}</strong></div></div><div className="pass-footer"><span>STUDENT PASSPORT</span><span>13 · 2025</span></div></aside>
    </div>
  </ScreenFrame>;
}
