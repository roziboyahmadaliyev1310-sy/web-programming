import { useId, useState } from 'react';

export default function ScreenFrame({ title, description, sourceFiles, children }) {
  const [view, setView] = useState('demo');
  const viewId = useId();
  return <section className="home-card screen-frame">
    <div className="screen-heading"><div><p className="section-kicker">PRACTICE SCREEN</p><h2>{title}</h2><p className="screen-description">{description}</p></div><span className="screen-sparkle" aria-hidden="true">✳</span></div>
    <div className="view-tabs" role="tablist" aria-label={`${title} view`}>
      <button id={`${viewId}-demo-tab`} type="button" role="tab" aria-controls={`${viewId}-demo-panel`} aria-selected={view === 'demo'} className={view === 'demo' ? 'view-tab active' : 'view-tab'} onClick={() => setView('demo')}>Live Demo</button>
      <button id={`${viewId}-source-tab`} type="button" role="tab" aria-controls={`${viewId}-source-panel`} aria-selected={view === 'source'} className={view === 'source' ? 'view-tab active' : 'view-tab'} onClick={() => setView('source')}>Source Code</button>
    </div>
    <div className="demo-view" id={`${viewId}-demo-panel`} role="tabpanel" aria-labelledby={`${viewId}-demo-tab`} tabIndex="0" hidden={view !== 'demo'}>{children}</div>
    <div className="source-view" id={`${viewId}-source-panel`} role="tabpanel" aria-labelledby={`${viewId}-source-tab`} tabIndex="0" hidden={view !== 'source'}>
      <div className="source-file-list">{sourceFiles.map(file => <details className="source-file" key={file.label}><summary>{file.label}<span>Open source</span></summary><pre><code>{file.source}</code></pre></details>)}</div>
    </div>
  </section>;
}
