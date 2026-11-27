function GradeCard({ student, threshold }) {
  const passed = student.score >= threshold

  return (
    <article
      className={`grade-card${passed ? ' is-passing' : ' is-failing'}`}
      data-grade-card
      data-score={student.score}
      data-passing={passed}
    >
      <div className="grade-card-heading">
        <div>
          <h4>{student.name}</h4>
          <p className="student-number">ID: {student.id}</p>
        </div>
        <span className={`grade-result${passed ? ' pass' : ' fail'}`}>
          {passed ? '합격 (Pass)' : '불합격 (Fail)'}
        </span>
      </div>
      <p className="grade-score">
        Score <strong>{student.score}</strong>
      </p>
    </article>
  )
}

export default GradeCard
