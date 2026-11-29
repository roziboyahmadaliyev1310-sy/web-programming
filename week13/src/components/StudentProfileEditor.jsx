import { useEffect, useRef, useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { ChoicePill, FieldError } from './FormParts.jsx';
import { addSkillTag, clearFileInput, firstInvalid, handleSkillEnter, isTenDigitId, isValidBio, photoFileError } from '../formUtils.js';
import utilsSource from '../formUtils.js?raw';
import source from './StudentProfileEditor.jsx?raw';

const majors = ['Computer Engineering', 'Software Engineering', 'AI', 'Data Science', 'Business'];
const emptyDraft = { name: '', studentId: '', major: '', year: '', bio: '' };

export default function StudentProfileEditor() {
  const [draft, setDraft] = useState(emptyDraft);
  const [draftPhoto, setDraftPhoto] = useState(null);
  const [savedProfile, setSavedProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [skillError, setSkillError] = useState('');
  const [fileError, setFileError] = useState('');
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fileInput = useRef(null);
  const formRef = useRef(null);
  const urls = useRef(new Set());
  const bioCount = draft.bio.length;

  const errors = {
    name: !draft.name.trim() ? 'Enter your name.' : '',
    studentId: !isTenDigitId(draft.studentId) ? 'Student ID must contain exactly 10 digits.' : '',
    major: !draft.major ? 'Choose a major.' : '',
    year: !draft.year ? 'Choose your year of study.' : '',
    bio: !isValidBio(draft.bio) ? !draft.bio.trim() ? 'Write a short bio.' : 'Bio must be under 200 characters (199 maximum).' : '',
    photo: fileError || (!draftPhoto ? photoFileError(null) : ''),
  };
  const show = key => (touched[key] || submitted) && errors[key];
  const valid = Object.values(errors).every(error => !error);

  useEffect(() => {
    const used = new Set([draftPhoto?.url, savedProfile?.photo?.url].filter(Boolean));
    for (const url of urls.current) {
      if (!used.has(url)) {
        URL.revokeObjectURL(url);
        urls.current.delete(url);
      }
    }
  });
  useEffect(() => () => {
    for (const url of urls.current) URL.revokeObjectURL(url);
    urls.current.clear();
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft(current => ({ ...current, [name]: value }));
  }

  function acceptFile(file) {
    if (!file) return;
    const error = photoFileError(file);
    if (error) {
      setFileError(error);
      setTouched(current => ({ ...current, photo: true }));
      return;
    }
    const url = URL.createObjectURL(file);
    urls.current.add(url);
    setDraftPhoto({ file, url });
    setFileError('');
    setTouched(current => ({ ...current, photo: true }));
    setSubmitted(false);
  }

  function handleFileChange(event) {
    acceptFile(event.target.files?.[0]);
    clearFileInput(event.target);
  }

  function handleDrop(event) {
    event.preventDefault();
    acceptFile(event.dataTransfer.files?.[0]);
  }

  function addSkill() {
    const result = addSkillTag(skills, skillInput);
    setSkillError(result.error);
    if (result.error) return;
    setSkills(result.items);
    setSkillInput('');
  }

  function handleSkillKeyDown(event) {
    handleSkillEnter(event, addSkill);
  }

  function removeSkill(skillToRemove) {
    setSkills(current => current.filter(skill => skill !== skillToRemove));
    setSkillError('');
  }

  function saveProfile(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!valid) {
      firstInvalid(formRef);
      return;
    }
    setSavedProfile({ ...draft, photo: draftPhoto, skills: [...skills] });
    setSubmitted(false);
  }

  function editProfile() {
    if (!savedProfile) return;
    setDraft({ name: savedProfile.name, studentId: savedProfile.studentId, major: savedProfile.major, year: savedProfile.year, bio: savedProfile.bio });
    setDraftPhoto(savedProfile.photo);
    setSkills([...savedProfile.skills]);
    setTouched({});
    setSubmitted(false);
    setFileError('');
  }

  function resetProfile() {
    setDraft(emptyDraft);
    setDraftPhoto(null);
    setSavedProfile(null);
    setSkills([]);
    setSkillInput('');
    setSkillError('');
    setFileError('');
    setTouched({});
    setSubmitted(false);
    clearFileInput(fileInput.current);
  }

  return <ScreenFrame title="Student Profile Editor" description="Build a student card, check your details, and save a snapshot to the preview." sourceFiles={[{ label: 'StudentProfileEditor.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="profile-editor-layout">
      <div className="demo-card profile-form-card">
        <form ref={formRef} noValidate onSubmit={saveProfile} className="practice-form profile-form">
          <div className="form-field"><label htmlFor="profile-name">Name <span className="required-mark">*</span></label><input id="profile-name" name="name" value={draft.name} onChange={updateField} onBlur={() => setTouched(current => ({ ...current, name: true }))} aria-invalid={Boolean(show('name'))} aria-describedby={show('name') ? 'profile-name-error' : undefined} autoComplete="name" placeholder="Your full name" /><FieldError id="profile-name-error">{show('name')}</FieldError></div>
          <div className="form-field"><label htmlFor="profile-id">Student ID (10 digits) <span className="required-mark">*</span></label><input id="profile-id" name="studentId" type="text" inputMode="numeric" value={draft.studentId} onChange={updateField} onBlur={() => setTouched(current => ({ ...current, studentId: true }))} aria-invalid={Boolean(show('studentId'))} aria-describedby={show('studentId') ? 'profile-id-error' : undefined} /><FieldError id="profile-id-error">{show('studentId')}</FieldError></div>
          <div className="form-field"><label htmlFor="profile-major">Major <span className="required-mark">*</span></label><select id="profile-major" name="major" value={draft.major} onChange={updateField} onBlur={() => setTouched(current => ({ ...current, major: true }))} aria-invalid={Boolean(show('major'))} aria-describedby={show('major') ? 'profile-major-error' : undefined}><option value="">Choose a major</option>{majors.map(major => <option key={major} value={major}>{major}</option>)}</select><FieldError id="profile-major-error">{show('major')}</FieldError></div>
          <fieldset className="choice-fieldset" onBlur={() => setTouched(current => ({ ...current, year: true }))}>
            <legend>Year <span className="required-mark">*</span></legend><div className="year-grid" role="radiogroup" tabIndex="-1" aria-label="Year of study" aria-invalid={Boolean(show('year'))} aria-describedby={show('year') ? 'profile-year-error' : undefined}>{['1', '2', '3', '4'].map(year => <ChoicePill type="radio" name="profile-year" value={year} key={year} checked={draft.year === year} onChange={() => setDraft(current => ({ ...current, year }))}>{year} <small>{Number(year) === 1 ? 'st' : Number(year) === 2 ? 'nd' : Number(year) === 3 ? 'rd' : 'th'} year</small></ChoicePill>)}</div><FieldError id="profile-year-error">{show('year')}</FieldError></fieldset>
          <div className="form-field"><div className="label-row"><label htmlFor="profile-bio">Bio <span className="required-mark">*</span></label><span className={bioCount >= 200 ? 'counter-meta danger' : 'counter-meta'}>{bioCount} / 200</span></div><textarea id="profile-bio" name="bio" value={draft.bio} onChange={updateField} onBlur={() => setTouched(current => ({ ...current, bio: true }))} aria-invalid={Boolean(show('bio'))} aria-describedby={show('bio') ? 'profile-bio-error' : undefined} placeholder="Tell us a little about yourself…" /><FieldError id="profile-bio-error">{show('bio')}</FieldError></div>
          <fieldset className="choice-fieldset photo-fieldset" aria-describedby={show('photo') ? 'profile-photo-error' : 'profile-photo-help'}>
            <legend>Profile photo <span className="required-mark">*</span></legend><p id="profile-photo-help" className="helper-copy">JPG, PNG, or WebP · up to 5 MB</p>
            <div className={`drop-zone${show('photo') ? ' invalid' : ''}`} role="button" tabIndex="0" aria-label="Choose or drop a profile photo" aria-invalid={Boolean(show('photo'))} onClick={() => fileInput.current?.click()} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); fileInput.current?.click(); } }} onDragOver={event => event.preventDefault()} onDrop={handleDrop} onBlur={() => setTouched(current => ({ ...current, photo: true }))}>
              <input ref={fileInput} className="visually-hidden" type="file" tabIndex="-1" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} aria-label="Upload profile photo" />
              {draftPhoto ? <><img className="draft-photo" src={draftPhoto.url} alt="Selected profile preview" /><span><strong>{draftPhoto.file.name}</strong><small>Click or drop a new photo to replace</small></span></> : <><span className="upload-icon" aria-hidden="true">↑</span><span><strong>Drop your photo here</strong><small>or click to browse files</small></span></>}
            </div>
            {draftPhoto && <button type="button" className="text-button remove-photo" onClick={() => { setDraftPhoto(null); setFileError(''); clearFileInput(fileInput.current); setTouched(current => ({ ...current, photo: true })); }}>Remove photo</button>}
            <FieldError id="profile-photo-error">{show('photo')}</FieldError>
          </fieldset>
          <div className="form-field"><label htmlFor="profile-skill">Skill tags <span className="optional-mark">OPTIONAL</span></label><div className="skill-entry"><input id="profile-skill" value={skillInput} onChange={event => { setSkillInput(event.target.value); setSkillError(''); }} onKeyDown={handleSkillKeyDown} placeholder="Add a skill" aria-describedby={skillError ? 'profile-skill-error' : 'profile-skill-help'} /><button className="button secondary" type="button" onClick={addSkill}>Add skill</button></div><p id="profile-skill-help" className="helper-copy">Press Enter or the button · up to 8 skills</p>{skillError && <FieldError id="profile-skill-error">{skillError}</FieldError>}{skills.length > 0 && <div className="tag-list">{skills.map(skill => <span className="skill-tag" key={skill}>{skill}<button type="button" aria-label={`Remove ${skill}`} onClick={() => removeSkill(skill)}>×</button></span>)}</div>}</div>
          <div className="form-actions"><button className="button primary shine-button" type="submit">Save profile <span aria-hidden="true">↗</span></button><button className="button secondary" type="button" onClick={resetProfile}>Reset</button></div>
          {!savedProfile && <p className="helper-copy">Save a valid profile to see it here.</p>}
        </form>
      </div>
      <aside className="profile-preview-area"><div className="preview-heading"><div><p className="section-kicker">YOUR STUDENT CARD</p><h3>Profile Preview</h3></div>{savedProfile && <span className="saved-badge">SAVED</span>}</div>
        {savedProfile ? <>
          <article className="profile-print-card" id="profile-print-card"><div className="print-card-top"><span>✳ CAMPUS PASSPORT</span><span>W13 · STUDENT</span></div><img className="saved-photo" src={savedProfile.photo.url} alt={`${savedProfile.name} profile`} /><p className="saved-major">{savedProfile.major} · YEAR {savedProfile.year}</p><h2>{savedProfile.name}</h2><p className="saved-id">STUDENT ID <strong>{savedProfile.studentId}</strong></p><p className="saved-bio">{savedProfile.bio}</p><div className="saved-bio-count">{savedProfile.bio.length} / 200 characters</div>{savedProfile.skills.length > 0 && <div className="tag-list saved-tags">{savedProfile.skills.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div>}<span className="print-card-seal" aria-hidden="true">R</span></article>
          <div className="preview-actions"><button type="button" className="button secondary" onClick={editProfile}>Edit</button><button type="button" className="button primary" onClick={() => window.print()}>Print Card</button></div>
        </> : <div className="preview-empty"><span aria-hidden="true">✳</span><p>Save a valid profile to see it here.</p></div>}
      </aside>
    </div>
  </ScreenFrame>;
}
