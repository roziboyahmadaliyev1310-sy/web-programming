import { useState } from 'react'
import CodeViewer from './components/CodeViewer.jsx'
import SelfChecker from './components/SelfChecker.jsx'
import StudentProfileCard from './components/StudentProfileCard.jsx'
import Task2 from './components/Task2.jsx'
import Task3 from './components/Task3.jsx'
import Task5 from './components/Task5.jsx'
import appSource from './App.jsx?raw'
import studentProfileCardSource from './components/StudentProfileCard.jsx?raw'
import './App.css'

const tabs = [
  { id: 'task-1', label: 'Task 1', title: 'Student Directory' },
  { id: 'task-2', label: 'Task 2', title: 'Study Guide' },
  { id: 'task-3', label: 'Task 3', title: 'Product Cards' },
  { id: 'task-4', label: 'Task 4', title: 'Portfolio Gallery' },
  { id: 'task-5', label: 'Task 5', title: 'Courses & Grades' },
]

function App() {
  // Keep the selected homework tab in React state.
  const [activeTab, setActiveTab] = useState('task-1')

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">WEEK 11 HOMEWORK</p>
        <h1>React Components &amp; Props</h1>
        <p className="page-intro">
          Practice building reusable components and passing data with props.
        </p>
      </header>

      <nav className="task-tabs" role="tablist" aria-label="Homework tasks">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`${tab.id}-tab`}
            className={`task-tab${activeTab === tab.id ? ' is-active' : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="task-panel"
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="task-tab-label">{tab.label}</span>
            <span className="task-tab-title">{tab.title}</span>
          </button>
        ))}
      </nav>

      <section
        className="task-panel"
        id="task-panel"
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
        tabIndex={0}
      >
        {activeTab === 'task-1' ? (
          <div className="directory">
            <div className="task-content">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">TASK 11-A</p>
                  <h2>Student Directory</h2>
                </div>
                <p className="student-count">3 students</p>
              </div>

              <div className="student-grid">
                <div className="student-card-wrap">
                  <StudentProfileCard
                    name="RUZIBOY"
                    studentId="202539434"
                    major="Computer Engineering"
                    year={2025}
                    gpa={4.3}
                  />
                </div>
                <div className="student-card-wrap">
                  <StudentProfileCard
                    name="AKHMADJON"
                    studentId="202539568"
                    major="Computer Engineering"
                    year={2025}
                    gpa={4.3}
                  />
                </div>
                <div className="student-card-wrap sample-card-wrap">
                  <span className="sample-badge">Sample data</span>
                  <StudentProfileCard
                    name="Sample Student"
                    studentId="000000000"
                    major="Computer Engineering"
                    year={2025}
                    gpa={3.8}
                  />
                </div>
              </div>

              <p className="task-explanation">
                StudentProfileCard receives five values as props and displays
                each student’s profile. The GPA is formatted to two decimal
                places.
              </p>
              <p className="incomplete-note">
                Draft: only 2 of the 7 Task 11-A rubric checks were provided.
                The other 5 are not assessed yet.
              </p>
              <SelfChecker taskId="task-1" appSource={appSource} />
              <CodeViewer
                examples={[
                  { file: 'App.jsx', source: appSource },
                  {
                    file: 'StudentProfileCard.jsx',
                    source: studentProfileCardSource,
                  },
                ]}
              />
            </div>
          </div>
        ) : activeTab === 'task-2' ? (
          <Task2 />
        ) : activeTab === 'task-3' ? (
          <Task3 />
        ) : activeTab === 'task-5' ? (
          <Task5 />
        ) : (
          <div className="coming-soon">
            <p className="eyebrow">TASK 4 · INCOMPLETE</p>
            <h2>Portfolio Gallery</h2>
            <p>
              The Task 4 instructions were not included in the available prompt,
              so its gallery is not implemented.
            </p>
            <p>
              Share the complete Task 4 instructions to continue without
              guessing requirements.
            </p>
            <SelfChecker taskId="task-4" />
          </div>
        )}
      </section>

      <section className="project-links" aria-label="Project links">
        <p className="eyebrow">PROJECT LINKS</p>
        <span className="link-status">GitHub: Not added yet</span>
        <span className="link-status">Live app: Not deployed yet</span>
      </section>

      <footer className="page-footer">
        <span>React Components &amp; Props</span>
        <span>Assignment draft · missing instructions are marked</span>
      </footer>
    </main>
  )
}

export default App
