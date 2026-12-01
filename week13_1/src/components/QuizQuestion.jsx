const LETTERS = ['A', 'B', 'C', 'D', 'E'];

// One multiple-choice question. Before grading the options are selectable;
// after grading, the right answer turns green and a wrong pick turns red.
export default function QuizQuestion({ number, total, question, selected, graded, onSelect }) {
  const isCorrect = selected === question.answer;
  return (
    <article className="card question">
      <p className="question-num">QUESTION {number} OF {total}</p>
      <h3>{question.question}</h3>
      <div className="options" role="radiogroup" aria-label={`Question ${number} options`}>
        {question.options.map((option, index) => {
          let state = '';
          if (graded && index === question.answer) state = ' correct';
          else if (graded && index === selected) state = ' wrong';
          else if (!graded && index === selected) state = ' selected';
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected === index}
              className={`option${state}`}
              disabled={graded}
              onClick={() => onSelect(index)}
            >
              <span className="letter">{LETTERS[index]}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {graded && (
        <p className={`explanation${isCorrect ? '' : ' miss'}`}>
          <strong>{isCorrect ? 'Correct. ' : selected === undefined ? `Not answered. Answer: ${LETTERS[question.answer]}. ` : `Incorrect. Answer: ${LETTERS[question.answer]}. `}</strong>
          {question.explanation}
        </p>
      )}
    </article>
  );
}
