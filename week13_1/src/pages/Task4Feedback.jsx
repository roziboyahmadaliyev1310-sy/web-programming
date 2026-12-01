import { Fragment, useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import Field, { a11yProps } from '../components/Field.jsx';
import CharCounter from '../components/CharCounter.jsx';

const TOPICS = ['Controlled Inputs', 'Validation', 'useRef', 'Accessibility', 'File Upload'];
const COMMENTS_MAX = 300;
const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
const EMPTY = { name: '', studentId: '', rating: '', topics: [], comments: '' };

export default function Task4Feedback() {
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);

  // Derived values, recomputed every render.
  const idError = form.studentId && !/^\d{10}$/.test(form.studentId) ? 'Student ID must be exactly 10 digits.' : '';
  const requiredMissing = !form.name.trim() || !form.studentId || !form.rating;
  const canSubmit = !requiredMissing && !idError; // the submit guard

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  // Multi-select checkboxes: add the value when checked, filter it out when unchecked.
  function toggleTopic(e) {
    const { value, checked } = e.target;
    setForm(prev => ({ ...prev, topics: checked ? [...prev.topics, value] : prev.topics.filter(topic => topic !== value) }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(form);
  }

  function startOver() {
    setForm(EMPTY);
    setTouched({});
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <>
        <Hero badge="Video Lecture · Slide 13 Challenge" title="Task 4: Course Feedback Form" />
        <Card badge="Submitted" title={`Thank you, ${submitted.name}!`} description="Here is a summary of the feedback you sent.">
          <dl className="summary">
            <dt>Student ID</dt><dd>{submitted.studentId}</dd>
            <dt>Rating</dt><dd><span style={{ color: 'var(--accent)' }}>{'★'.repeat(Number(submitted.rating))}</span>{'☆'.repeat(5 - Number(submitted.rating))} ({RATING_LABELS[submitted.rating]})</dd>
            <dt>Topics</dt><dd>{submitted.topics.join(', ') || 'None selected'}</dd>
            <dt>Comments</dt><dd>{submitted.comments || 'No comments'}</dd>
          </dl>
          <div className="btn-row" style={{ marginTop: 16 }}>
            <button type="button" className="btn" onClick={startOver}>Send another response</button>
          </div>
        </Card>
      </>
    );
  }

  return (
    <>
      <Hero badge="Video Lecture · Slide 13 Challenge" title="Task 4: Course Feedback Form" subtitle="Format validation · star rating radios · topic checkboxes · disabled-when-empty submit" />
      <Card title="Rate this week" description="Name, student ID and a rating are required. The submit button stays disabled until they are filled.">
        <form className="form" noValidate onSubmit={handleSubmit}>
          <div className="row-2">
            <Field id="fb-name" label="Name" required>
              <input className="input" id="fb-name" name="name" value={form.name} onChange={handleChange} />
            </Field>
            <Field id="fb-id" label="Student ID" required hint="10 digits" error={touched.studentId ? idError : ''}>
              <input className="input" name="studentId" inputMode="numeric" maxLength={10} value={form.studentId} onChange={handleChange} onBlur={() => setTouched(prev => ({ ...prev, studentId: true }))} {...a11yProps('fb-id', touched.studentId ? idError : '', true)} />
            </Field>
          </div>

          {/* Stars are radio inputs. They are listed 5→1 and shown reversed, so CSS "~" can light up every star up to the chosen one. */}
          <fieldset className="field">
            <legend>Rating <span className="req" aria-hidden="true">*</span></legend>
            <div className="btn-row">
              <div className="stars">
                {[5, 4, 3, 2, 1].map(star => (
                  <Fragment key={star}>
                    <input type="radio" id={`star-${star}`} name="rating" value={String(star)} checked={form.rating === String(star)} onChange={handleChange} />
                    <label htmlFor={`star-${star}`} title={`${star} star${star > 1 ? 's' : ''}`}>
                      <span aria-hidden="true">★</span>
                      <span className="visually-hidden">{star} star{star > 1 ? 's' : ''} ({RATING_LABELS[star]})</span>
                    </label>
                  </Fragment>
                ))}
              </div>
              <span className="hint" aria-live="polite">{form.rating ? `${form.rating} / 5 · ${RATING_LABELS[form.rating]}` : 'Choose 1–5 stars'}</span>
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>Topics that helped you most</legend>
            <div className="choice-row">
              {TOPICS.map(topic => (
                <label key={topic} className="choice">
                  <input type="checkbox" value={topic} checked={form.topics.includes(topic)} onChange={toggleTopic} />{topic}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="fb-comments">Comments</label>
            <textarea className="textarea" id="fb-comments" name="comments" maxLength={COMMENTS_MAX} value={form.comments} onChange={handleChange} aria-describedby="fb-count" />
            <CharCounter id="fb-count" length={form.comments.length} max={COMMENTS_MAX} />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn" disabled={!canSubmit}>Submit feedback</button>
            {!canSubmit && <span className="hint">{requiredMissing ? 'Fill in name, student ID and rating to submit.' : 'Fix the student ID to submit.'}</span>}
          </div>
        </form>
      </Card>
    </>
  );
}
