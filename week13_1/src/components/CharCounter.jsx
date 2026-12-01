// Live "x / max" counter that turns yellow, then red, as the limit gets close.
export default function CharCounter({ id, length, max, showRemaining = false }) {
  const remaining = max - length;
  const tone = remaining <= max * 0.05 ? ' danger' : remaining <= max * 0.15 ? ' warn' : '';
  return (
    <span className={`counter${tone}`} id={id} aria-live="polite">
      {length} / {max}{showRemaining && ` · ${remaining} characters remaining`}
    </span>
  );
}
