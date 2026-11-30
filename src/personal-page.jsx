import { useEffect, useRef, useState } from 'react';

const PROFILE_KEY = 'ruziboy-learning-space-profile';
const DEFAULT_PROFILE = {
  name: 'Ruziboy',
  major: 'Computer Engineering',
  year: '1',
  bio: 'I’m Ruziboy, a web programming student learning to create useful, interactive experiences with HTML, CSS, and JavaScript.',
  skills: [],
};
const MAJORS = ['Computer Engineering', 'Software Engineering', 'AI', 'Data Science', 'Business'];

function loadProfile() {
  try {
    const stored = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (stored && typeof stored === 'object') {
      return {
        ...DEFAULT_PROFILE,
        ...stored,
        skills: Array.isArray(stored.skills) ? stored.skills.filter(skill => typeof skill === 'string') : [],
      };
    }
  } catch { /* Use the default profile when storage is empty or unavailable. */ }
  return DEFAULT_PROFILE;
}

function firstInitial(name) {
  return name.trim().charAt(0).toUpperCase() || 'R';
}

// Reusable labelled field: the label, error and note come in as props, the control as children.
export function FormField({ id, label, required = false, error, note, className = 'profile-field', errorClass = 'profile-error', children }) {
  return <div className={className}>
    <label htmlFor={id}>{label} {required && <span aria-hidden="true">*</span>}</label>
    {children}
    {note}
    {error && <span className={errorClass} id={`${id}-error`} role="alert">{error}</span>}
  </div>;
}

function SkillTags({ skills, label, onRemove }) {
  if (skills.length === 0) return null;
  return <ul className={`profile-tags${onRemove ? ' editable-tags' : ''}`} aria-label={label}>
    {skills.map(skill => <li key={skill}>{skill}{onRemove && <button type="button" aria-label={`Remove ${skill}`} onClick={() => onRemove(skill)}>×</button>}</li>)}
  </ul>;
}

// Owns its own input state and reports the new list to the parent through onChange (lifting state up).
function SkillTagEditor({ skills, onChange }) {
  const [skillInput, setSkillInput] = useState('');
  const [skillError, setSkillError] = useState('');

  function addSkill(event) {
    if (event.key === 'Enter') event.preventDefault();
    if (event.type !== 'click' && event.key !== 'Enter') return;
    const skill = skillInput.trim();
    if (!skill) return;
    if (skills.some(item => item.toLowerCase() === skill.toLowerCase())) {
      setSkillError('That skill is already on your list.');
      return;
    }
    onChange([...skills, skill]);
    setSkillInput('');
    setSkillError('');
  }

  return <div className="profile-field">
    <label htmlFor="profile-skill">Skill tags</label>
    <div className="skill-entry"><input id="profile-skill" value={skillInput} onChange={event => { setSkillInput(event.target.value); setSkillError(''); }} onKeyDown={addSkill} placeholder="Type a skill and press Enter" /><button className="profile-edit-button" type="button" onClick={addSkill}>Add skill</button></div>
    {skillError && <span className="profile-error" role="alert">{skillError}</span>}
    <SkillTags skills={skills} label="Editable skill tags" onRemove={skill => { onChange(skills.filter(item => item !== skill)); setSkillError(''); }} />
  </div>;
}

function ProfileSummary({ profile, photo, editing, message, onEdit }) {
  return <div className="about-summary">
    <div className="about-avatar profile-avatar" aria-hidden="true">
      {photo ? <img src={photo} alt="" /> : firstInitial(profile.name)}
    </div>
    <div className="about-copy">
      <div className="about-title-row">
        <div><h2 id="about-heading">A little about me</h2><p className="profile-name">{profile.name}</p></div>
        {!editing && <button className="profile-edit-button" type="button" onClick={onEdit}>Edit My Profile</button>}
      </div>
      <p>{profile.bio}</p>
      {(profile.major || profile.year) && <p className="profile-study">{profile.major}{profile.year ? ` · Year ${profile.year}` : ''}</p>}
      <SkillTags skills={profile.skills} label="Profile skills" />
      {message && <p className="profile-save-message" role="status">{message}</p>}
    </div>
  </div>;
}

export function ProfileEditor() {
  const [profile, setProfile] = useState(loadProfile);
  const [draft, setDraft] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [photoPreview, setPhotoPreview] = useState('');
  const [draftPhotoPreview, setDraftPhotoPreview] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const fileInput = useRef(null);
  const photoUrls = useRef(new Set());

  // Release every photo preview URL when the component unmounts.
  useEffect(() => {
    const urls = photoUrls.current;
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, []);

  // Keep the browser tab title in sync with the saved profile name.
  useEffect(() => {
    document.title = `${profile.name} · Web Programming`;
  }, [profile.name]);

  const errors = {
    name: draft.name.trim() ? '' : 'Enter your name.',
    major: draft.major ? '' : 'Choose your major.',
    year: draft.year ? '' : 'Choose your year of study.',
    bio: !draft.bio.trim() ? 'Write a short bio.' : draft.bio.length >= 200 ? 'Bio must be under 200 characters.' : '',
  };
  const showError = field => submitted && errors[field];

  function updateField(event) {
    const { name, value } = event.target;
    setDraft(current => ({ ...current, [name]: value }));
    setSaveMessage('');
  }

  function beginEdit() {
    setDraft({ ...profile, skills: [...profile.skills] });
    setDraftPhotoPreview(photoPreview);
    setEditing(true);
    setSubmitted(false);
    setPhotoError('');
    setSaveMessage('');
  }

  function cancelEdit() {
    setDraft({ ...profile, skills: [...profile.skills] });
    setEditing(false);
    setSubmitted(false);
    setPhotoError('');
    if (draftPhotoPreview && draftPhotoPreview !== photoPreview) URL.revokeObjectURL(draftPhotoPreview);
    setDraftPhotoPreview(photoPreview);
    if (fileInput.current) fileInput.current.value = '';
  }

  function choosePhoto(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Photo must be 5 MB or smaller.');
      return;
    }
    if (draftPhotoPreview && draftPhotoPreview !== photoPreview) URL.revokeObjectURL(draftPhotoPreview);
    const url = URL.createObjectURL(file);
    photoUrls.current.add(url);
    setDraftPhotoPreview(url);
    setPhotoError('');
  }

  function saveProfile(event) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean) || photoError) return;

    const nextProfile = { ...draft, skills: [...draft.skills] };
    setProfile(nextProfile);
    if (photoPreview && photoPreview !== draftPhotoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(draftPhotoPreview);
    setEditing(false);
    setSubmitted(false);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile));
      setSaveMessage('Changes are saved only in this browser. Your photo preview resets after reload.');
    } catch {
      setSaveMessage('Profile updated for this visit, but browser storage is unavailable.');
    }
  }

  return <section className={`about profile-about${editing ? ' is-editing' : ''}`} aria-labelledby="about-heading">
    <ProfileSummary profile={profile} photo={editing ? draftPhotoPreview : photoPreview} editing={editing} message={saveMessage} onEdit={beginEdit} />

    {editing && <form className="profile-form" noValidate onSubmit={saveProfile}>
      <div className="profile-form-grid">
        <FormField id="profile-name" label="Name" required error={showError('name')}>
          <input id="profile-name" name="name" value={draft.name} onChange={updateField} aria-invalid={Boolean(showError('name'))} aria-describedby={showError('name') ? 'profile-name-error' : undefined} />
        </FormField>
        <FormField id="profile-major" label="Major" required error={showError('major')}>
          <select id="profile-major" name="major" value={draft.major} onChange={updateField} aria-invalid={Boolean(showError('major'))} aria-describedby={showError('major') ? 'profile-major-error' : undefined}>
            <option value="">Choose a major</option>
            {MAJORS.map(major => <option key={major} value={major}>{major}</option>)}
          </select>
        </FormField>
      </div>

      <fieldset className="profile-year-field">
        <legend>Year of study <span aria-hidden="true">*</span></legend>
        <div className="profile-year-options">{['1', '2', '3', '4'].map(year => <label key={year}><input type="radio" name="year" value={year} checked={draft.year === year} onChange={updateField} />Year {year}</label>)}</div>
        {showError('year') && <span className="profile-error" role="alert">{errors.year}</span>}
      </fieldset>

      <div className="profile-field">
        <label htmlFor="profile-bio">Bio <span aria-hidden="true">*</span></label>
        <textarea id="profile-bio" name="bio" rows="3" maxLength="199" value={draft.bio} onChange={updateField} aria-invalid={Boolean(showError('bio'))} aria-describedby="profile-bio-count profile-bio-error" />
        <div className="profile-bio-meta"><span id="profile-bio-count" aria-live="polite">{draft.bio.length} / 199 characters</span>{showError('bio') && <span className="profile-error" id="profile-bio-error" role="alert">{errors.bio}</span>}</div>
      </div>

      <div className="profile-field">
        <label htmlFor="profile-photo">Photo <span className="profile-optional">Optional · image up to 5 MB</span></label>
        <input ref={fileInput} id="profile-photo" type="file" accept="image/*" onChange={choosePhoto} aria-describedby="profile-photo-note profile-photo-error" />
        {draftPhotoPreview && <img className="profile-photo-preview" src={draftPhotoPreview} alt="Selected profile photo preview" />}
        <span className="profile-field-note" id="profile-photo-note">Photo preview only; it resets after reload.</span>
        {photoError && <span className="profile-error" id="profile-photo-error" role="alert">{photoError}</span>}
      </div>

      <SkillTagEditor skills={draft.skills} onChange={skills => setDraft(current => ({ ...current, skills }))} />

      <div className="profile-form-actions"><button className="profile-save-button" type="submit">Save</button><button className="profile-cancel-button" type="button" onClick={cancelEdit}>Cancel</button></div>
      <p className="profile-field-note">Profile text and skill tags are saved only in this browser. The photo preview is temporary and resets after reload.</p>
    </form>}
  </section>;
}

const CONTACT_FIELDS = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'message', label: 'Message', multiline: true },
];

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [complete, setComplete] = useState(false);
  const errors = {
    name: form.name.trim() ? '' : 'Enter your name.',
    email: !form.email.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Enter a valid email address.',
    message: form.message.trim() ? '' : 'Write a message.',
  };
  const showError = field => (touched[field] || submitted) && errors[field];

  function update(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setComplete(false);
  }

  const touch = field => setTouched(current => ({ ...current, [field]: true }));

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    setForm({ name: '', email: '', message: '' });
    setTouched({});
    setSubmitted(false);
    setComplete(true);
  }

  return <section className="contact-section" aria-labelledby="contact-heading">
    <div className="contact-heading"><p className="contact-kicker">SAY HELLO</p><h2 id="contact-heading">Contact Me</h2><p>This is a local form practice. Your message is not sent or stored.</p></div>
    <form className="contact-form" noValidate onSubmit={submit}>
      {CONTACT_FIELDS.map(({ name, label, type, multiline }) => {
        const id = `contact-${name}`;
        const props = { id, name, value: form[name], onChange: update, onBlur: () => touch(name), 'aria-invalid': Boolean(showError(name)), 'aria-describedby': showError(name) ? `${id}-error` : undefined };
        return <FormField key={name} id={id} label={label} required error={showError(name)} className={`contact-field${multiline ? ' contact-message-field' : ''}`} errorClass="contact-error">
          {multiline ? <textarea rows="4" {...props} /> : <input type={type} {...props} />}
        </FormField>;
      })}
      <div className="contact-submit-row"><button className="contact-submit" type="submit">Complete practice message</button>{complete && <p className="contact-success" role="status">Practice message completed. Nothing was sent.</p>}</div>
    </form>
  </section>;
}
