import { useState } from 'react'
import CourseCard from './CourseCard.jsx'
import GradeCard from './GradeCard.jsx'

const courses = [
  { id: 'c-1', title: 'React Fundamentals', instructor: 'Sora Yoon', credits: 3, required: true },
  { id: 'c-2', title: 'Web Accessibility', instructor: 'Daniel Kwon', credits: 2, required: true },
  { id: 'c-3', title: 'Interface Design', instructor: 'Nari Song', credits: 3, required: false },
  { id: 'c-4', title: 'JavaScript Essentials', instructor: 'Jiho Moon', credits: 3, required: true },
  { id: 'c-5', title: 'Creative Coding', instructor: 'Yejun Seo', credits: 2, required: false },
]

const students = [
  { id: 'SAMPLE-01', name: 'Arin Jeong', score: 94 },
  { id: 'SAMPLE-02', name: 'Taemin Ryu', score: 82 },
  { id: 'SAMPLE-03', name: 'Yuna Baek', score: 71 },
  { id: 'SAMPLE-04', name: 'Seojun Oh', score: 59 },
  { id: 'SAMPLE-05', name: 'Nari Cho', score: 45 },
  { id: 'SAMPLE-06', name: 'Hyejin Nam', score: 60 },
]

function CourseGradeBoard() {
  const [courseFilter, setCourseFilter] = useState('all')
  const [threshold, setThreshold] = useState(60)

  const visibleCourses = courses.filter((course) => {
    if (courseFilter === 'required') return course.required
    if (courseFilter === 'elective') return !course.required
    return true
  })
  const passingCount = students.filter(
    (student) => student.score >= threshold,
  ).length

  return (
    <div className="course-grade-board">
      <section className="activity-section" aria-labelledby="course-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">COURSE CATALOG</p>
            <h3 id="course-heading">Courses</h3>
          </div>
          <label className="select-label">
            Filter courses
            <select
              value={courseFilter}
              onChange={(event) => setCourseFilter(event.target.value)}
              data-course-filter
            >
              <option value="all">All courses</option>
              <option value="required">Required</option>
              <option value="elective">Elective</option>
            </select>
          </label>
        </div>

        <div
          className="course-grid"
          data-course-total={courses.length}
          data-required-course-count={courses.filter((course) => course.required).length}
          data-elective-course-count={courses.filter((course) => !course.required).length}
          data-active-course-filter={courseFilter}
        >
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={course.instructor}
              credits={course.credits}
              required={course.required}
            />
          ))}
        </div>
      </section>

      <section className="activity-section" aria-labelledby="grade-heading">
        <div className="section-heading grade-board-heading">
          <div>
            <p className="eyebrow">GRADE BOARD · SAMPLE DATA</p>
            <h3 id="grade-heading">Student Grades</h3>
          </div>
          <p className="passing-count" data-passing-count>
            Passing: <strong>{passingCount}</strong> / {students.length}
          </p>
        </div>

        <label className="threshold-control">
          <span>
            Pass threshold <strong data-threshold-value>{threshold}</strong>
          </span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={threshold}
            onChange={(event) => setThreshold(Number(event.target.value))}
            aria-label="Pass threshold"
            data-threshold-slider
          />
          <span className="range-labels">
            <span>0</span>
            <span>100</span>
          </span>
        </label>

        <div
          className="grade-grid"
          data-grade-total={students.length}
          data-grade-threshold={threshold}
        >
          {students.map((student) => (
            <GradeCard
              key={student.id}
              student={student}
              threshold={threshold}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default CourseGradeBoard
