import { useState } from 'react';

export default function SourceCode({ files }) {
  const [active, setActive] = useState(0);
  const selected = files[active];

  return (
    <section className="source-section">
      <h3>Source Code</h3>
      <div className="source-tabs" role="tablist" aria-label="Source files">
        {files.map((file, index) => (
          <button
            className={`source-tab${active === index ? ' active' : ''}`}
            key={file.label}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
          >
            {file.label}
          </button>
        ))}
      </div>
      <pre className="source-code" role="tabpanel"><code>{selected.source}</code></pre>
    </section>
  );
}
