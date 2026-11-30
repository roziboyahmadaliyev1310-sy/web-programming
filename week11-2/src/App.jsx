import { useState } from 'react'
import CodeViewer from './components/CodeViewer.jsx'
import SelfChecker from './components/SelfChecker.jsx'
import StudentProfileCard from './components/StudentProfileCard.jsx'
import Task2 from './components/Task2.jsx'
import Task3 from './components/Task3.jsx'
import Task4 from './components/Task4.jsx'
import Task5 from './components/Task5.jsx'
import { ProfileView, ReactConceptCheck } from './components/FeatureViews.jsx'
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
  const [activeView, setActiveView] = useState('tasks')

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">WEEK 11 HOMEWORK</p>
        <h1>React Components &amp; Props</h1>
        <p className="page-intro">
          Practice building reusable components and passing data with props.
        </p>
      </header>

      <nav className="feature-nav" aria-label="Week 11-2 views">
        <button type="button" aria-pressed={activeView === 'profile'} className={activeView === 'profile' ? 'is-active' : ''} onClick={() => setActiveView('profile')}>My Profile</button>
        <button type="button" aria-pressed={activeView === 'concept-check'} className={activeView === 'concept-check' ? 'is-active' : ''} onClick={() => setActiveView('concept-check')}>Concept Check</button>
        <button type="button" aria-pressed={activeView === 'tasks'} className={activeView === 'tasks' ? 'is-active' : ''} onClick={() => setActiveView('tasks')}>Five Tasks</button>
      </nav>

      {activeView === 'profile' ? (
        <ProfileView
          initials="RA"
          name="AKHMADALIEV RUZIBOY"
          studentId="202539434"
          major="Computer Engineering"
          course="Web Programming (K0126_002)"
          propsNote="This profile card receives each displayed value through props, so the same component can present different students."
          onBack={() => setActiveView('tasks')}
        />
      ) : activeView === 'concept-check' ? (
        <ReactConceptCheck />
      ) : (
        <>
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
                        name="Minji Park"
                        studentId="202539434"
                        major="Computer Engineering"
                        year={2025}
                        gpa={4.3}
                      />
                    </div>
                    <div className="student-card-wrap">
                      <StudentProfileCard
                        name="Joon Lee"
                        studentId="202539568"
                        major="Computer Engineering"
                        year={2025}
                        gpa={4.3}
                      />
                    </div>
                    <div className="student-card-wrap sample-card-wrap">
                      <span className="sample-badge">Sample data</span>
                      <StudentProfileCard
                        name="Asilbek"
                        studentId="202439457"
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
            ) : activeTab === 'task-4' ? (
              <Task4 />
            ) : activeTab === 'task-5' ? (
              <Task5 />
            ) : null}
          </section>
        </>
      )}

      <section className="project-links" aria-label="Project links">
        <p className="eyebrow">PROJECT LINKS</p>
        <a className="link-status" href="https://github.com/roziboyahmadaliyev1310-sy/web-programming/tree/main/week11-2" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="link-status" href="https://roziboyahmadaliyev1310-sy.github.io/web-programming/week11-2/dist/index.html" target="_blank" rel="noopener noreferrer">Live app</a>
      </section>

      <footer className="page-footer">
        <span>React Components &amp; Props</span>
        <span>Assignment draft · missing instructions are marked</span>
      </footer>
    </main>
  )
}

export default App
