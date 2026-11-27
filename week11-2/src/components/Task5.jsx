import CodeViewer from './CodeViewer.jsx'
import CourseGradeBoard from './CourseGradeBoard.jsx'
import SelfChecker from './SelfChecker.jsx'
import courseBoardSource from './CourseGradeBoard.jsx?raw'
import courseCardSource from './CourseCard.jsx?raw'
import gradeCardSource from './GradeCard.jsx?raw'

function Task5() {
  return (
    <div className="task-content">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TASK 5</p>
          <h2>Course Catalog &amp; Grades</h2>
        </div>
      </div>
      <p className="task-explanation">
        CourseCard and GradeCard receive their data through props. The course
        filter and pass-threshold slider use state in the parent board.
      </p>
      <CourseGradeBoard />
      <SelfChecker taskId="task-5" courseBoardSource={courseBoardSource} />
      <CodeViewer
        examples={[
          { file: 'CourseCard.jsx', source: courseCardSource },
          { file: 'GradeCard.jsx', source: gradeCardSource },
          { file: 'CourseGradeBoard.jsx', source: courseBoardSource },
        ]}
      />
    </div>
  )
}

export default Task5
