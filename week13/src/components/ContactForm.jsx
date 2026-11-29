import { useRef, useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { FieldError, SuccessMessage } from './FormParts.jsx';
import { firstInvalid, isEmail } from '../formUtils.js';
import source from './ContactForm.jsx?raw';
import utilsSource from '../formUtils.js?raw';

const emptyContact = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(emptyContact);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [successName, setSuccessName] = useState('');
  const formRef = useRef(null);
  const errors = {
    name: !form.name.trim() ? 'Please enter your name.' : '',
    email: !form.email.trim() ? 'Please enter your email address.' : !isEmail(form.email) ? 'Enter a valid email address.' : '',
    message: !form.message.trim() ? 'Please write a message.' : '',
  };
  const showError = key => (touched[key] || submitted) && errors[key];

  function update(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setSuccessName('');
  }

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) {
      firstInvalid(formRef);
      return;
    }
    setSuccessName(form.name.trim());
    setForm(emptyContact);
    setTouched({});
    setSubmitted(false);
  }

  return <ScreenFrame title="Contact Form" description="Practice required text fields and email validation. This form stays in your browser." sourceFiles={[{ label: 'ContactForm.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="demo-card contact-layout">
      <form ref={formRef} noValidate onSubmit={submit} className="practice-form">
        {['name', 'email', 'message'].map(field => {
          const label = field[0].toUpperCase() + field.slice(1);
          const isMessage = field === 'message';
          return <div className="form-field" key={field}>
            <label htmlFor={`contact-${field}`}>{label}<span className="required-mark"> *</span></label>
            {isMessage ? <textarea id={`contact-${field}`} name={field} value={form[field]} onChange={update} onBlur={() => setTouched(current => ({ ...current, [field]: true }))} aria-invalid={Boolean(showError(field))} aria-describedby={showError(field) ? `contact-${field}-error` : undefined} placeholder="Type your message…" /> : <input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} value={form[field]} onChange={update} onBlur={() => setTouched(current => ({ ...current, [field]: true }))} aria-invalid={Boolean(showError(field))} aria-describedby={showError(field) ? `contact-${field}-error` : undefined} autoComplete={field === 'email' ? 'email' : 'name'} placeholder={field === 'name' ? 'Your name' : 'you@example.com'} />}
            <FieldError id={`contact-${field}-error`}>{showError(field)}</FieldError>
          </div>;
        })}
        <button className="button primary shine-button" type="submit">Send practice message <span aria-hidden="true">↗</span></button>
        <p className="helper-copy">Practice only — nothing is sent or stored.</p>
      </form>
      <aside className="form-aside"><span className="aside-symbol" aria-hidden="true">✉</span><h3>A little note goes a long way.</h3><p>Fill in each field to practice checking required values and a valid email address.</p>{successName && <SuccessMessage title="Message ready!">Thanks, {successName}. Your practice message was accepted and the form is clear.</SuccessMessage>}</aside>
    </div>
  </ScreenFrame>;
}
