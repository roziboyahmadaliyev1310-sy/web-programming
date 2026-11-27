function Card({ title, children }) {
  return (
    <article className="reusable-card">
      <h4>{title}</h4>
      <div className="reusable-card-content">{children}</div>
    </article>
  )
}

export default Card
