// Accessible field wrapper: <label htmlFor> matches the input id, and the error
// gets an id so the input can point at it with aria-describedby.
export default function Field({ id, label, required = false, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
      {children}
      {hint && <span className="hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="error" id={`${id}-error`} role="alert">{error}</span>}
    </div>
  );
}

// Props to spread onto an input so screen readers announce its error.
export function a11yProps(id, error, hint = false) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return { id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy || undefined };
}
