import { useState } from 'react';
import Card from '../components/Card.jsx';
import Hero from '../components/Hero.jsx';
import QuizQuestion from '../components/QuizQuestion.jsx';
import { slideQuizzes, sprintQuiz } from '../data/quizData.js';

// One reusable quiz: it owns which option is picked per question and whether it was graded.
function QuizSet({ questions, showAnsweredInHeader = false, title }) {
  const [answers, setAnswers] = useState({}); // { questionIndex: optionIndex }
  const [graded, setGraded] = useState(false);

  const answeredCount = Object.keys(answers).length;                                        // derived
  const score = questions.filter((question, index) => answers[index] === question.answer).length; // derived

  function select(questionIndex, optionIndex) {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionIndex })); // computed key again
  }

  function retry() {
    setAnswers({});
    setGraded(false);
  }

  const percent = Math.round((score / questions.length) * 100);

  return (
    <div className="form">
      <div className="quiz-top">
        {title ? <h2 className="card-title">{title}</h2> : <span />}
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
          onSelect={optionIndex => select(index, optionIndex)}
        />
      ))}

      <Card className="score">
        {graded ? (
          <>
            <span className="score-value">{score} / {questions.length}</span>
            <span role="status">{percent}% · {percent === 100 ? 'Perfect score!' : percent >= 70 ? 'Nice work. Review the red ones.' : 'Read the explanations and try again.'}</span>
            <button type="button" className="btn ghost" onClick={retry}>Retry</button>
          </>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => setGraded(true)}>Grade &amp; Check Answers</button>
            {answeredCount < questions.length && !showAnsweredInHeader && <span className="hint">{questions.length - answeredCount} unanswered</span>}
            {answeredCount < questions.length && showAnsweredInHeader && <span className="hint">You can grade now; unanswered questions count as wrong.</span>}
          </>
        )}
      </Card>
    </div>
  );
}

const TABS = [
  { id: 'sprint', label: 'Sprint Quiz (12 Official Questions)' },
  { id: 'slides', label: 'Lecture Slide Quizzes (Quiz 1–8)' },
];

export default function Task6Quiz() {
  const [tab, setTab] = useState('sprint');

  return (
    <>
      <Hero badge="Sprint Quiz & Mastery" title="Task 6: Monday Sprint Quiz & Slide Quizzes" subtitle="Pick an answer for each question, then grade to see the score and explanations." />

      <div className="subtabs" role="tablist" aria-label="Quiz type">
        {TABS.map(item => (
          <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-controls={`panel-${item.id}`} aria-selected={tab === item.id} className="subtab" onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'sprint'
          ? <QuizSet questions={sprintQuiz} showAnsweredInHeader title="Week 13 Monday Sprint Quiz" />
          : (
            <div className="form" style={{ gap: 40 }}>
              {slideQuizzes.map(quiz => (
                <QuizSet key={quiz.title} title={quiz.title} questions={quiz.questions} />
              ))}
            </div>
          )}
      </div>
    </>
  );
}
