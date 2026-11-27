import Card from './Card.jsx'
import CodeViewer from './CodeViewer.jsx'
import NotificationList from './NotificationList.jsx'
import ProfileCard from './ProfileCard.jsx'
import SelfChecker from './SelfChecker.jsx'
import cardSource from './Card.jsx?raw'
import notificationSource from './NotificationList.jsx?raw'
import profileSource from './ProfileCard.jsx?raw'

const profiles = [
  {
    id: 'my-profile',
    name: 'RUZIBOY',
    role: 'Computer Engineering Student',
    email: 'roziboyakhmadaliyev1310@gmail.com',
  },
  {
    id: 'sample-profile-1',
    name: 'Sample Student',
    role: 'Sample Researcher',
    email: 'student@example.invalid',
    isSample: true,
  },
  {
    id: 'sample-profile-2',
    name: 'Sample Designer',
    role: 'Sample Designer',
    email: 'designer@example.invalid',
    isSample: true,
  },
]

function Task2() {
  return (
    <div className="task-content">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TASK 2</p>
          <h2>Study Guide Exercises</h2>
        </div>
      </div>
      <p className="task-explanation">
        These examples pass values into reusable components. The notification
        list also keeps its own changing items in React state.
      </p>

      <section className="activity-section" aria-labelledby="profile-exercise-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXERCISE 1</p>
            <h3 id="profile-exercise-heading">Profile Cards</h3>
          </div>
        </div>
        <div className="profile-grid">
          {profiles.map((profile) => (
            <div className="profile-card-wrap" key={profile.id}>
              {profile.isSample && (
                <span className="profile-sample-label">Sample profile</span>
              )}
              <ProfileCard
                name={profile.name}
                role={profile.role}
                email={profile.email}
              />
            </div>
          ))}
        </div>
        <p className="example-note">
          No avatar URL is passed to these cards, so each uses the local default
          avatar.
        </p>
      </section>

      <NotificationList />

      <section className="activity-section" aria-labelledby="children-card-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXERCISE 3</p>
            <h3 id="children-card-heading">Reusable Card with children</h3>
          </div>
        </div>
        <div className="reusable-card-demo">
          <Card title="Props pass the title">
            <p>This text is passed as <code>props.children</code>.</p>
          </Card>
          <Card title="Children can be different">
            <ul>
              <li>One Card component</li>
              <li>Two different contents</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="incomplete-section" aria-labelledby="monday-lab-heading">
        <p className="eyebrow">EXERCISE 4 · INCOMPLETE</p>
        <h3 id="monday-lab-heading">Monday Lab: StudentCard Attendance Challenge</h3>
        <p>
          The challenge instructions were not included in the available prompt,
          so this section is not implemented.
        </p>
      </section>

      <SelfChecker
        taskId="task-2"
        notificationSource={notificationSource}
      />
      <CodeViewer
        examples={[
          { file: 'ProfileCard.jsx', source: profileSource },
          { file: 'NotificationList.jsx', source: notificationSource },
          { file: 'Card.jsx', source: cardSource },
        ]}
      />
    </div>
  )
}

export default Task2
