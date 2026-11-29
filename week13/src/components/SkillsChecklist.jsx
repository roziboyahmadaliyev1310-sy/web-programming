import { useState } from 'react';
import ScreenFrame from './ScreenFrame.jsx';
import { ChoicePill } from './FormParts.jsx';
import { toggleSelection } from '../formUtils.js';
import utilsSource from '../formUtils.js?raw';
import source from './SkillsChecklist.jsx?raw';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Git'];

export default function SkillsChecklist() {
  const [selected, setSelected] = useState([]);
  function toggle(skill) {
    setSelected(current => toggleSelection(current, skill));
  }

  return <ScreenFrame title="Skills Checklist" description="Choose the tools and technologies you’re practicing this term." sourceFiles={[{ label: 'SkillsChecklist.jsx', source }, { label: 'formUtils.js', source: utilsSource }]}>
    <div className="demo-card skills-demo">
      <fieldset className="choice-fieldset"><legend>Pick your skills</legend><p className="helper-copy">Choose as many as you like. Your choices update instantly.</p>
        <div className="choice-grid">{skills.map(skill => <ChoicePill key={skill} value={skill} checked={selected.includes(skill)} onChange={() => toggle(skill)}>{skill}</ChoicePill>)}</div>
      </fieldset>
      <div className="skills-summary"><div className="summary-line"><span>Selected skills</span><strong>{selected.length} of 6 selected</strong></div><div className="progress-track" role="progressbar" aria-label="Skills selected" aria-valuemin="0" aria-valuemax="6" aria-valuenow={selected.length}><span className="progress-fill good" style={{ width: `${selected.length / 6 * 100}%` }} /></div>
        <div className="tag-list" aria-live="polite">{selected.length ? selected.map(skill => <span className="skill-tag" key={skill}><i aria-hidden="true">✓</i>{skill}</span>) : <span className="helper-copy">Your selected skills will appear here.</span>}</div>
      </div>
    </div>
  </ScreenFrame>;
}
