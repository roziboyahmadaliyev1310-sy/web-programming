import { useState } from 'react'
import { calculatePracticeScore, createQuizAttempt, recordQuizAnswer } from './conceptQuiz.js'
import './FeatureViews.css'

function PropDrivenProfileCard({ initials, name, studentId, major, course, propsNote }) {
  return (
    <article className="feature-profile-card">
      <div className="profile-card-heading">
        <div className="profile-initials" aria-label={`Initials: ${initials}`}>{initials}</div>
        <div className="profile-identity">
          <p className="feature-eyebrow">STUDENT PROFILE</p>
          <h2>{name}</h2>
        </div>
      </div>
      <dl className="profile-facts">
        <div><dt>Student ID</dt><dd>{studentId}</dd></div>
        <div><dt>Major</dt><dd>{major}</dd></div>
        <div className="course-fact"><dt>Course</dt><dd>{course}</dd></div>
      </dl>
      <p className="profile-props-note">{propsNote}</p>
    </article>
  )
}

export function ProfileView({ initials, name, studentId, major, course, propsNote, onBack }) {
  return (
    <section className="feature-view" aria-labelledby="profile-view-title">
      <div className="feature-view-heading">
        <div>
          <p className="feature-eyebrow">REUSABLE COMPONENT</p>
          <h2 id="profile-view-title">My Profile</h2>
        </div>
        <p>One component, with every profile value supplied through props.</p>
      </div>
      <PropDrivenProfileCard
        initials={initials}
        name={name}
        studentId={studentId}
        major={major}
        course={course}
        propsNote={propsNote}
      />
      <button className="feature-back-button" type="button" onClick={onBack}>Back to Week 11-2</button>
    </section>
  )
}

export function ReactConceptCheck() {
  const [attempt, setAttempt] = useState(createQuizAttempt)
  const { questions, answers } = attempt
  const score = calculatePracticeScore(questions, answers)

  function chooseAnswer(questionId, optionId) {
    setAttempt((current) => ({
      ...current,
      answers: recordQuizAnswer(current.answers, questionId, optionId),
    }))
  }

  function tryAgain() {
    setAttempt(createQuizAttempt())
  }

  return (
    <section className="feature-view concept-check-view" aria-labelledby="concept-check-title">
      <div className="feature-view-heading">
        <div>
          <p className="feature-eyebrow">THREE QUICK QUESTIONS</p>
          <h2 id="concept-check-title">React Concept Check</h2>
        </div>
        <p>Choose one answer for each question. Your choices lock after you answer.</p>
      </div>
      <p className="practice-score" aria-live="polite">Practice score: {score} / 3</p>
      <div className="question-list">
        {questions.map((question, index) => {
          const answered = Object.hasOwn(answers, question.id)
          const isCorrect = answers[question.id] === question.correctId
          return (
            <article className="concept-question-card" key={question.id}>
              <h3><span className="question-count">0{index + 1}</span>{question.prompt}</h3>
              <div className="answer-options" aria-label={`Answers for question ${index + 1}`}>
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.id
                  const correctOption = option.id === question.correctId
                  const answerClass = answered && correctOption ? ' is-correct' : ''
                  const wrongClass = selected && !correctOption ? ' is-wrong' : ''
                  return (
                    <button
                      className={`answer-option${selected ? ' is-selected' : ''}${answerClass}${wrongClass}`}
                      type="button"
                      key={option.id}
                      disabled={answered}
                      aria-pressed={selected}
                      onClick={() => chooseAnswer(question.id, option.id)}
                    >
                      <span>{option.text}</span>
                      {answered && correctOption && <span className="answer-icon" aria-hidden="true">✓</span>}
                      {selected && !correctOption && <span className="answer-icon" aria-hidden="true">✕</span>}
                    </button>
                  )
                })}
              </div>
              {answered && (
                <p className={`answer-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}`} role="status">
                  <span className="feedback-icon" aria-hidden="true">{isCorrect ? '✓' : '✕'}</span>
                  <span><strong>{isCorrect ? 'Correct.' : 'Not quite.'}</strong> {question.explanation}</span>
                </p>
              )}
            </article>
          )
        })}
      </div>
      <button className="try-again-button" type="button" onClick={tryAgain}>Try again</button>
    </section>
  )
}
