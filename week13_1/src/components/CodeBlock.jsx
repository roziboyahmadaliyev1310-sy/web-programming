// Shows source code as plain text (React escapes it, so no HTML injection).
export default function CodeBlock({ title, code }) {
  return (
    <div>
      {title && <p className="code-title">{title}</p>}
      <pre className="code"><code>{code.trim()}</code></pre>
    </div>
  );
}
