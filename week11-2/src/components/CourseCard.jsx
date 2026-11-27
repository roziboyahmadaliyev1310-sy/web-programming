function CourseCard({ title, instructor, credits, required }) {
  return (
    <article
      className="course-card"
      data-course-card
      data-required={required}
    >
      <div className="course-card-heading">
        <span className={`course-badge${required ? ' is-required' : ' is-elective'}`}>
          {required ? '필수 (Required)' : '선택 (Elective)'}
        </span>
        <span className="credit-badge">{credits} credits</span>
      </div>
      <h4>{title}</h4>
      <p>Instructor: {instructor}</p>
    </article>
  )
}

export default CourseCard
