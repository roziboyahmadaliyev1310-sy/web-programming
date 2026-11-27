function StudentProfileCard({ name, studentId, major, year, gpa }) {
  return (
    <article className="student-card">
      <div className="student-card-top">
        <span className="card-kicker">STUDENT PROFILE</span>
        <span className="year-badge">{year}</span>
      </div>

      <h3>{name}</h3>

      <dl className="student-details">
        <div>
          <dt>Student ID</dt>
          <dd>{studentId}</dd>
        </div>
        <div>
          <dt>Major</dt>
          <dd>{major}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{year}</dd>
        </div>
        <div>
          <dt>GPA</dt>
          <dd>{Number(gpa).toFixed(2)}</dd>
        </div>
      </dl>
    </article>
  )
}

export default StudentProfileCard
