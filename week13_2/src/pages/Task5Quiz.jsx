import { useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import QuizQuestion from '../components/QuizQuestion.jsx';
import SubTabs from '../components/SubTabs.jsx';
import { conceptQuizzes, sprintQuiz } from '../data/quizData.js';

// One reusable quiz: it owns the picked option per question and whether it was graded.
function QuizSet({ questions, title }) {
  const [answers, setAnswers] = useState({}); // { questionIndex: optionIndex }
  const [graded, setGraded] = useState(false);

  const answeredCount = Object.keys(answers).length;                                              // derived
  const score = questions.filter((question, index) => answers[index] === question.answer).length; // derived
  const percent = Math.round((score / questions.length) * 100);

  return (
    <div className="form">
      <div className="quiz-top">
        <h2 className="card-title">{title}</h2>
        <span className="answered" aria-live="polite">Answered: <strong>{answeredCount}</strong> / {questions.length}</span>
      </div>
      {questions.map((question, index) => (
        <QuizQuestion
          key={question.question}
          number={index + 1}
          total={questions.length}
          question={question}
          selected={answers[index]}
          graded={graded}
          onSelect={optionIndex => setAnswers(prev => ({ ...prev, [index]: optionIndex }))}
        />
      ))}
      <Card className="score">
        {graded ? (
          <>
            <span className="score-value">{score} / {questions.length}</span>
            <span role="status">{percent}% · {percent === 100 ? 'Perfect score!' : percent >= 70 ? 'Nice work. Review the red ones.' : 'Read the explanations and try again.'}</span>
            <button type="button" className="btn ghost" onClick={() => { setAnswers({}); setGraded(false); }}>Retry</button>
          </>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => setGraded(true)}>Grade &amp; Check Answers</button>
            {answeredCount < questions.length && <span className="hint">{questions.length - answeredCount} unanswered (counted as wrong)</span>}
          </>
        )}
      </Card>
    </div>
  );
}

const TABS = [
  { id: 'sprint', label: `Sprint Quiz (${sprintQuiz.length} Questions)` },
  { id: 'concepts', label: `Lecture Concept Quizzes (Quiz 1–${conceptQuizzes.length})` },
];

export default function Task5Quiz() {
  const [tab, setTab] = useState('sprint');
  return (
    <>
      <Hero badge="Sprint Quiz & Mastery" title="Task 5: Friday Sprint Quiz & Concepts" subtitle="Pick an answer for each question, then grade to see your score and an explanation for every answer." />
      <SubTabs label="Quiz type" tabs={TABS} active={tab} onChange={setTab} />
      {tab === 'sprint'
        ? <QuizSet questions={sprintQuiz} title="Week 13 Friday Sprint Quiz: React Router" />
        : (
          <div className="form" style={{ gap: 40 }}>
            {conceptQuizzes.map(quiz => <QuizSet key={quiz.title} title={quiz.title} questions={quiz.questions} />)}
          </div>
        )}
    </>
  );
}
