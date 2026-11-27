import { useRef, useState } from 'react'

const notificationTypes = {
  success: { icon: '✅', label: 'Success', message: 'Your update was saved.' },
  warning: { icon: '⚠️', label: 'Warning', message: 'Please review this item.' },
  info: { icon: 'ℹ️', label: 'Information', message: 'Here is a helpful update.' },
}

const initialNotifications = [
  { id: 'notice-1', type: 'success' },
  { id: 'notice-2', type: 'warning' },
  { id: 'notice-3', type: 'info' },
]

function NotificationList() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const nextId = useRef(4)

  function addNotification(type) {
    const id = `notice-${nextId.current}`
    nextId.current += 1
    setNotifications((current) => [...current, { id, type }])
  }

  function dismissNotification(id) {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id),
    )
  }

  return (
    <section className="activity-section" aria-labelledby="notification-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">EXERCISE 2</p>
          <h3 id="notification-heading">Notification List</h3>
        </div>
      </div>

      <div className="notification-actions" aria-label="Add a notification">
        {Object.entries(notificationTypes).map(([type, details]) => (
          <button
            key={type}
            className="secondary-button"
            type="button"
            data-add-type={type}
            onClick={() => addNotification(type)}
          >
            {details.icon} Add {details.label.toLowerCase()}
          </button>
        ))}
      </div>

      <ul className="notification-list" aria-live="polite">
        {notifications.map((notification) => {
          const details = notificationTypes[notification.type]
          return (
            <li
              className={`notification-item notification-${notification.type}`}
              key={notification.id}
              data-notification-type={notification.type}
            >
              <span className="notification-icon" aria-hidden="true">
                {details.icon}
              </span>
              <div className="notification-copy">
                <strong>{details.label}</strong>
                <p>{details.message}</p>
              </div>
              <button
                className="dismiss-button"
                type="button"
                aria-label={`Dismiss ${details.label.toLowerCase()} notification`}
                onClick={() => dismissNotification(notification.id)}
              >
                Dismiss
              </button>
            </li>
          )
        })}
        {notifications.length === 0 && (
          <li className="empty-notifications">No notifications right now.</li>
        )}
      </ul>
    </section>
  )
}

export default NotificationList
