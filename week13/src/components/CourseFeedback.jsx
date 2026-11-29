import { useRef, useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { ChoicePill, FieldError, SuccessMessage } from './FormParts.jsx';
import { areCommentsValid, firstInvalid, isEightDigitId } from '../formUtils.js';
import utilsSource from '../formUtils.js?raw';
import source from './CourseFeedback.jsx?raw';

const topics = ['HTML', 'CSS', 'JavaScript', 'Git', 'React'];
const ratings = [
  { value: '5', label: '5 stars', stars: '★★★★★' },
  { value: '4', label: '4 stars', stars: '★★★★☆' },
  { value: '3', label: '3 stars', stars: '★★★☆☆' },
];

export default function CourseFeedback() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [rating, setRating] = useState('');
  const [covered, setCovered] = useState([]);
  const [comments, setComments] = useState('');
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const errors = {
    name: !name.trim() ? 'Please enter your name.' : '',
    studentId: !isEightDigitId(studentId) ? 'Student ID must contain exactly 8 digits.' : '',
    rating: !rating ? 'Choose a rating to continue.' : '',
    comments: !areCommentsValid(comments) ? 'Comments must be 300 characters or fewer.' : '',
  };
  const valid = Object.values(errors).every(error => !error);
  const show = key => (touched[key] || submitted) && errors[key];

  function toggleTopic(topic) {
    setCovered(current => current.includes(topic) ? current.filter(item => item !== topic) : [...current, topic]);
  }

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!valid) firstInvalid(formRef);
  }

  return <ScreenFrame title="Course Feedback" description="Share a quick course reflection. Your feedback remains on this page." sourceFiles={[{ label: 'CourseFeedback.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="demo-card feedback-layout">
      <form ref={formRef} className="practice-form feedback-form" onSubmit={submit} noValidate>
        <div className="form-field"><label htmlFor="feedback-name">Student name <span className="required-mark">*</span></label><input id="feedback-name" value={name} onChange={event => { setName(event.target.value); setSubmitted(false); }} onBlur={() => setTouched(current => ({ ...current, name: true }))} aria-invalid={Boolean(show('name'))} aria-describedby={show('name') ? 'feedback-name-error' : undefined} autoComplete="name" /> <FieldError id="feedback-name-error">{show('name')}</FieldError></div>
        <div className="form-field"><label htmlFor="feedback-id">Student ID (8 digits) <span className="required-mark">*</span></label><input id="feedback-id" value={studentId} onChange={event => { setStudentId(event.target.value); setSubmitted(false); }} onBlur={() => setTouched(current => ({ ...current, studentId: true }))} inputMode="numeric" aria-invalid={Boolean(show('studentId'))} aria-describedby={show('studentId') ? 'feedback-id-error' : undefined} /> <FieldError id="feedback-id-error">{show('studentId')}</FieldError></div>
        <fieldset className="choice-fieldset" onBlur={() => setTouched(current => ({ ...current, rating: true }))}><legend>Rating <span className="required-mark">*</span></legend><div className="choice-grid">{ratings.map(option => <ChoicePill key={option.value} type="radio" name="feedback-rating" value={option.value} checked={rating === option.value} onChange={event => { setRating(event.target.value); setSubmitted(false); }} ariaInvalid={show('rating')} ariaDescribedby={show('rating') ? 'feedback-rating-error' : undefined}>{option.stars} <small>{option.label}</small></ChoicePill>)}</div><FieldError id="feedback-rating-error">{show('rating')}</FieldError></fieldset>
        <fieldset className="choice-fieldset"><legend>Topics covered well (optional)</legend><div className="choice-grid compact">{topics.map(topic => <ChoicePill key={topic} value={topic} checked={covered.includes(topic)} onChange={() => { toggleTopic(topic); setSubmitted(false); }}>{topic}</ChoicePill>)}</div></fieldset>
        <div className="form-field"><div className="label-row"><label htmlFor="feedback-comments">Comments (optional)</label><span className={comments.length > 300 ? 'counter-meta danger' : 'counter-meta'}>{comments.length} / 300</span></div><textarea id="feedback-comments" value={comments} onChange={event => { setComments(event.target.value); setSubmitted(false); }} onBlur={() => setTouched(current => ({ ...current, comments: true }))} aria-invalid={Boolean(show('comments'))} aria-describedby={show('comments') ? 'feedback-comments-error' : undefined} placeholder="What should we keep or change?" /><FieldError id="feedback-comments-error">{show('comments')}</FieldError></div>
        <button className="button primary shine-button" type="submit" disabled={!valid}>Submit practice feedback <span aria-hidden="true">↗</span></button>
        <p className="helper-copy">No data is sent. This is a front-end practice form.</p>
      </form>
      <aside className="feedback-aside"><span className="aside-symbol" aria-hidden="true">✦</span><h3>Your voice shapes the class.</h3><p>Required information: your name, eight-digit student ID, and a rating.</p>{submitted && valid && <div className="feedback-summary"><SuccessMessage title="Feedback recorded">Thank you, {name.trim()}. This summary is only shown in this practice page.</SuccessMessage><dl><div><dt>Student ID</dt><dd>{studentId}</dd></div><div><dt>Rating</dt><dd>{ratings.find(item => item.value === rating)?.label}</dd></div><div><dt>Topics</dt><dd>{covered.join(', ') || 'None selected'}</dd></div><div><dt>Comments</dt><dd>{comments.trim() || 'No comment provided'}</dd></div></dl></div>}</aside>
    </div>
  </ScreenFrame>;
}
