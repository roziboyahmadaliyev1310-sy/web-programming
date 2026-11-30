const defaultAvatar = './default-avatar.svg'

function ProfileCard({ name, role, email, avatarUrl = defaultAvatar }) {
  const imageUrl = avatarUrl || defaultAvatar

  return (
    <article className="profile-card" data-profile-card>
      <img
        className="profile-avatar"
        src={imageUrl}
        alt={`${name} profile`}
        data-default-avatar={imageUrl === defaultAvatar}
        onError={(event) => {
          if (event.currentTarget.src !== new URL(defaultAvatar, window.location.href).href) {
            event.currentTarget.src = defaultAvatar
          }
        }}
      />
      <div className="profile-card-copy">
        <h3>{name}</h3>
        <p className="profile-role">{role}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </article>
  )
}

export default ProfileCard
