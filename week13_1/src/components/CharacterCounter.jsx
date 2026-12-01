import { useRef, useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { characterCount } from '../formUtils.js';
import utilsSource from '../formUtils.js?raw';
import source from './CharacterCounter.jsx?raw';

export default function CharacterCounter() {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);
  const { count, over, progress, tone } = characterCount(text);

  function clearText() {
    setText('');
    textareaRef.current?.focus();
  }

  return <ScreenFrame title="Live Character Counter" description="Watch your writing grow while the limit stays visible." sourceFiles={[{ label: 'CharacterCounter.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="demo-card counter-demo">
      <div className="form-field"><label htmlFor="counter-text">Text to count</label><textarea ref={textareaRef} id="counter-text" value={text} onChange={event => setText(event.target.value)} placeholder="Write a note, idea, or message…" aria-describedby="counter-help" /></div>
      <div className={`counter-meta ${tone}`}><span id="counter-help">{over > 0 ? `${over} characters over the limit` : count >= 180 ? 'You’re getting close to the limit' : 'Your text is looking good'}</span><strong aria-live="polite">{count} / 200</strong></div>
      <div className="progress-track" role="progressbar" aria-label="Character limit used" aria-valuemin="0" aria-valuemax="200" aria-valuenow={Math.min(count, 200)}><span className={`progress-fill ${tone}`} style={{ width: `${progress}%` }} /></div>
      <div className="counter-actions"><span className="helper-copy">{over ? 'Your text is kept intact.' : '200 characters maximum, no text is cut.'}</span><button type="button" className="button secondary" onClick={clearText} disabled={!text}>Clear text</button></div>
    </div>
  </ScreenFrame>;
}
