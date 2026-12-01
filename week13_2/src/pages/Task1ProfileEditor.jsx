import { useRef, useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import Field, { a11yProps } from '../components/Field.jsx';
import CharCounter from '../components/CharCounter.jsx';

const MAJORS = ['Computer Science', 'Software', 'AI', 'Design', 'Business'];
const YEARS = ['1', '2', '3', '4'];
const BIO_MAX = 200;
const EMPTY_FORM = { fullName: '', studentId: '', email: '', major: '', year: '', bio: '' };

// Validation is a plain function: it reads the form and returns an errors object.
function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!/^\d{10}$/.test(form.studentId)) errors.studentId = 'Student ID must be exactly 10 digits.';
  if (!form.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  if (!form.major) errors.major = 'Choose a major.';
  if (!form.year) errors.year = 'Choose your year.';
  if (form.bio.length > BIO_MAX) errors.bio = `Bio must be ${BIO_MAX} characters or fewer.`;
  return errors;
}

export default function Task1ProfileEditor() {
  // ONE state object for every text-like field.
  const [form, setForm] = useState(EMPTY_FORM);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [skillMessage, setSkillMessage] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  // useRef points at the hidden <input type="file"> so a normal button can open it.
  const fileInputRef = useRef(null);

  // ONE handler for all fields: [name] is a computed key, so e.target.name decides which field changes.
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear that field's error as soon as the user fixes it.
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
    setSubmitted(null);
  }

  // The student ID input only keeps digits, up to 10.
  function handleStudentId(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    handleChange({ target: { name: 'studentId', value: digits } });
  }

  function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl); // free the previous preview
    setPhotoUrl(URL.createObjectURL(file));      // a temporary URL the <img> can show
  }

  function addSkill(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // Enter would otherwise submit the whole form
    const skill = skillInput.trim();
    if (!skill) return;
    if (skills.some(item => item.toLowerCase() === skill.toLowerCase())) {
      setSkillMessage(`"${skill}" is already in your list.`);
      return;
    }
    setSkills(prev => [...prev, skill]); // new array, never push()
    setSkillInput('');
    setSkillMessage('');
  }

  function removeSkill(skill) {
    setSkills(prev => prev.filter(item => item !== skill));
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return; // return early: invalid forms are not submitted
    }
    setSubmitted({ ...form, skills, photo: photoUrl ? 'selected (preview only)' : null });
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setSkills([]);
    setSkillInput('');
    setSkillMessage('');
    setErrors({});
    setSubmitted(null);
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  const initials = form.fullName.trim().split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      <Hero badge="Official Homework · Slide 37" title="Task 1: Student Profile Editor" subtitle="One state object · one handleChange · useRef photo upload · live preview" />
      <div className="grid-2">
        <Card title="Edit profile" description="Every input is controlled: its value comes from state and onChange writes it back.">
          <form className="form" noValidate onSubmit={handleSubmit}>
            <Field id="fullName" label="Full name" required error={errors.fullName}>
              <input className="input" name="fullName" value={form.fullName} onChange={handleChange} autoComplete="name" {...a11yProps('fullName', errors.fullName)} />
            </Field>

            <div className="row-2">
              <Field id="studentId" label="Student ID" required error={errors.studentId} hint="Exactly 10 digits">
                <input className="input" name="studentId" inputMode="numeric" value={form.studentId} onChange={handleStudentId} {...a11yProps('studentId', errors.studentId, true)} />
              </Field>
              <Field id="email" label="Email" required error={errors.email}>
                <input className="input" type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" {...a11yProps('email', errors.email)} />
              </Field>
            </div>

            {/* Controlled <select>: the value prop on <select> picks the option. */}
            <Field id="major" label="Major" required error={errors.major}>
              <select className="select" name="major" value={form.major} onChange={handleChange} {...a11yProps('major', errors.major)}>
                <option value="">Choose a major</option>
                {MAJORS.map(major => <option key={major} value={major}>{major}</option>)}
              </select>
            </Field>

            {/* Radios share one name; checked compares each value with state. */}
            <fieldset className="field" aria-describedby={errors.year ? 'year-error' : undefined}>
              <legend>Year <span className="req" aria-hidden="true">*</span></legend>
              <div className="choice-row">
                {YEARS.map(year => (
                  <label key={year} className="choice">
                    <input type="radio" name="year" value={year} checked={form.year === year} onChange={handleChange} />
                    Year {year}
                  </label>
                ))}
              </div>
              {errors.year && <span className="error" id="year-error" role="alert">{errors.year}</span>}
            </fieldset>

            <div className="field">
              <label htmlFor="bio">Bio</label>
              <textarea className="textarea" id="bio" name="bio" maxLength={BIO_MAX} value={form.bio} onChange={handleChange} aria-describedby="bio-count" />
              <CharCounter id="bio-count" length={form.bio.length} max={BIO_MAX} />
            </div>

            <div className="field">
              <span className="label">Photo</span>
              {/* The real file input is hidden; the button clicks it through the ref. */}
              <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handlePhoto} aria-label="Profile photo" />
              <div className="btn-row">
                <button type="button" className="btn ghost small" onClick={() => fileInputRef.current.click()}>
                  {photoUrl ? 'Change photo' : 'Upload photo'}
                </button>
                <span className="hint">Preview only, nothing is uploaded.</span>
              </div>
            </div>

            <div className="field">
              <label htmlFor="skillInput">Skills</label>
              <input className="input" id="skillInput" value={skillInput} placeholder="Type a skill and press Enter" onChange={e => { setSkillInput(e.target.value); setSkillMessage(''); }} onKeyDown={addSkill} aria-describedby={skillMessage ? 'skill-message' : undefined} />
              {skillMessage && <span className="error" id="skill-message" role="alert">{skillMessage}</span>}
              {skills.length > 0 && (
                <ul className="tags" aria-label="Your skills">
                  {skills.map(skill => (
                    <li key={skill} className="tag">
                      {skill}
                      <button type="button" aria-label={`Remove ${skill}`} onClick={() => removeSkill(skill)}>×</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="btn-row">
              <button type="submit" className="btn">Save profile</button>
              <button type="button" className="btn ghost" onClick={handleReset}>Reset</button>
            </div>

            {submitted && (
              <div className="form" role="status">
                <p className="alert success">Profile saved. This is the payload that would be sent:</p>
                <pre className="payload">{JSON.stringify(submitted, null, 2)}</pre>
              </div>
            )}
          </form>
        </Card>

        {/* The preview reads the same state, so it updates on every keystroke. */}
        <Card className="preview-card" badge="Live" title="Profile Preview">
          <div className="avatar" aria-hidden="true">
            {photoUrl ? <img src={photoUrl} alt="" /> : initials || '?'}
          </div>
          {photoUrl && <span className="visually-hidden">Profile photo selected</span>}
          <h3 style={{ fontSize: '1.5rem' }}>{form.fullName || 'Your name'}</h3>
          <div className="preview-meta">
            <span><strong>Student ID:</strong> {form.studentId || '—'}</span>
            <span><strong>Email:</strong> {form.email || '—'}</span>
            <span><strong>Major:</strong> {form.major || '—'}{form.year && ` · Year ${form.year}`}</span>
          </div>
          <p style={{ color: form.bio ? 'var(--text)' : 'var(--muted)' }}>{form.bio || 'Your bio will appear here.'}</p>
          {skills.length > 0 && (
            <ul className="tags" aria-label="Preview skills">
              {skills.map(skill => <li key={skill} className="tag static">{skill}</li>)}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
