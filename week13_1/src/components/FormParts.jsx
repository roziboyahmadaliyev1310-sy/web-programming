export function FieldError({ id, children }) {
  if (!children) return null;
  return <p className="field-error" id={id} role="alert"><span aria-hidden="true">!</span>{children}</p>;
}

export function SuccessMessage({ title, children }) {
  return <div className="success-card" role="status"><Celebration /><span className="success-icon" aria-hidden="true">✓</span><div><h3>{title}</h3><p>{children}</p></div></div>;
}

export function Celebration() {
  return <span className="confetti" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</span>;
}

export function ChoicePill({ type = 'checkbox', name, value, checked, onChange, onBlur, ariaInvalid, ariaDescribedby, children, id }) {
  return <label className={`choice-pill${checked ? ' selected' : ''}`}>
    <input id={id} type={type} name={name} value={value} checked={checked} onChange={onChange} onBlur={onBlur} aria-invalid={ariaInvalid} aria-describedby={ariaDescribedby} />
    <span className="choice-content">{children}<i className="choice-check" aria-hidden="true">✓</i></span>
  </label>;
}
