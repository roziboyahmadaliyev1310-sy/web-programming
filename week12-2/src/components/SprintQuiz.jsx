import { useState } from 'react';
import { fridayQuiz, lectureQuiz } from '../data/quizData.js';

export default function SprintQuiz() {
  const [activeQuiz, setActiveQuiz] = useState('friday');
  const [fridayAnswers, setFridayAnswers] = useState(() => Array(fridayQuiz.length).fill(null));
  const [lectureAnswers, setLectureAnswers] = useState(() => Array(lectureQuiz.length).fill(null));
  const questions = activeQuiz === 'friday' ? fridayQuiz : lectureQuiz;
  const answers = activeQuiz === 'friday' ? fridayAnswers : lectureAnswers;
  const setAnswers = activeQuiz === 'friday' ? setFridayAnswers : setLectureAnswers;
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);
  const percentage = Math.round(score / questions.length * 100);

  function resetQuiz() {
    setAnswers(Array(questions.length).fill(null));
  }

  return <div className="task-stack">
    <section className="panel student-card"><div className="student-avatar" aria-hidden="true">RA</div><div className="student-info"><p className="kicker">STUDENT CARD</p><h2>AKHMADALIEV RUZIBOY</h2><p className="secondary">Student ID: 202539434</p><p className="secondary">Web Programming (K0126_002), Week 12 Friday</p></div><span className="active-status"><i />Active Session</span></section>
    <section className="panel quiz-panel">
      <div className="quiz-subtabs" role="tablist" aria-label="Quiz sets">
        <button className={`quiz-subtab${activeQuiz === 'friday' ? ' active' : ''}`} type="button" role="tab" aria-selected={activeQuiz === 'friday'} onClick={() => setActiveQuiz('friday')}>Friday Sprint Quiz (12 Questions)</button>
        <button className={`quiz-subtab${activeQuiz === 'lecture' ? ' active' : ''}`} type="button" role="tab" aria-selected={activeQuiz === 'lecture'} onClick={() => setActiveQuiz('lecture')}>Lecture Slides Quizzes 1–8 (Slides 7–37)</button>
      </div>
      <div className="quiz-summary"><div><span className="secondary">Score</span><strong>{score} / {questions.length}</strong></div><div><span className="secondary">Percentage</span><strong>{percentage}%</strong></div><button className="button" type="button" onClick={resetQuiz}>Reset</button></div>
      <div className="question-list">{questions.map((item, questionIndex) => {
        const selected = answers[questionIndex];
        return <article className="question-card" key={`${activeQuiz}-${questionIndex}`}>
          <h3>{activeQuiz === 'friday' && <span className="question-number">{questionIndex + 1}</span>}{item.question}</h3>
          <div className="answer-list">{item.options.map((option, optionIndex) => {
            const isCorrect = optionIndex === item.answer;
            const className = selected === null ? 'answer-option' : `answer-option${isCorrect ? ' correct' : selected === optionIndex ? ' incorrect' : ''}`;
            return <button className={className} type="button" key={option} disabled={selected !== null} onClick={() => setAnswers(current => current.map((answer, index) => index === questionIndex ? optionIndex : answer))}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{selected !== null && isCorrect && <span className="answer-mark">Correct</span>}</button>;
          })}</div>
          {selected !== null && <p className={`answer-feedback${selected === item.answer ? ' is-correct' : ' is-incorrect'}`} role="status">{selected === item.answer ? 'Correct.' : `Not quite. The correct answer is ${String.fromCharCode(65 + item.answer)}.`} {item.explanation || ''}</p>}
        </article>;
      })}</div>
    </section>
  </div>;
}
