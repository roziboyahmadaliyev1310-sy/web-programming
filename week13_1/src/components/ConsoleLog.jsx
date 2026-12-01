// Green console panel. The parent owns the entries (lifted state) and passes them in as props.
// The list is drawn newest-last inside a column-reverse box, so the newest line stays in view
// without any scrolling code.
export default function ConsoleLog({ entries, onClear }) {
  return (
    <section className="card console" aria-labelledby="console-title">
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <h2 id="console-title" className="card-title" style={{ color: 'var(--green)' }}>Console Event Log</h2>
        <button type="button" className="btn ghost small" onClick={onClear}>Clear Console</button>
      </div>
      <div className="console-body" role="log" aria-live="polite">
        <div>
          {entries.map(entry => (
            <div key={entry.id}><span className="time">[{entry.time}]</span> {entry.message}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
