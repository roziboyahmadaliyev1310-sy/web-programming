import Badge from './Badge.jsx';

// Reusable card: an optional badge, title and description, then any children.
export default function Card({ badge, title, description, highlight = false, className = '', children, as: Tag = 'section' }) {
  return (
    <Tag className={`card${highlight ? ' highlight' : ''} ${className}`.trim()}>
      {(badge || title || description) && (
        <div className="card-head">
          {badge && <Badge>{badge}</Badge>}
          {title && <h2 className="card-title">{title}</h2>}
          {description && <p>{description}</p>}
        </div>
      )}
      {children}
    </Tag>
  );
}
