import { describeError } from '../lib/github.js';

export function Loading({ children }) {
  return (
    <div className="loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

export function ErrorBox({ error, onRetry, ...messages }) {
  const { title, detail } = describeError(error, messages);
  return (
    <div className="error-state" role="alert">
      <span className="error-icon" aria-hidden="true">!</span>
      <div>
        <h3>{title}</h3>
        <p>{detail}</p>
      </div>
      {onRetry && error.status !== 404 && error.status !== 409 && (
        <button type="button" className="btn ghost small" onClick={onRetry}>Try again</button>
      )}
    </div>
  );
}

export function EmptyState({ icon = '⌕', children }) {
  return (
    <div className="empty-state" role="status">
      <span className="empty-icon" aria-hidden="true">{icon}</span>
      <p>{children}</p>
    </div>
  );
}
