import Badge from './Badge.jsx';

export default function Hero({ badge, title, subtitle, children }) {
  return (
    <header className="hero">
      {badge && <Badge>{badge}</Badge>}
      <h1>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {children}
    </header>
  );
}
