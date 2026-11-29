import { useState } from 'react';
import CharacterCounter from './components/CharacterCounter.jsx';
import ContactForm from './components/ContactForm.jsx';
import SkillsChecklist from './components/SkillsChecklist.jsx';
import CourseFeedback from './components/CourseFeedback.jsx';
import MultiStepRegistration from './components/MultiStepRegistration.jsx';
import StudentProfileEditor from './components/StudentProfileEditor.jsx';

const screens = [
  { id: 'counter', label: 'Character Counter', Component: CharacterCounter },
  { id: 'contact', label: 'Contact Form', Component: ContactForm },
  { id: 'skills', label: 'Skills Checklist', Component: SkillsChecklist },
  { id: 'feedback', label: 'Course Feedback', Component: CourseFeedback },
  { id: 'registration', label: 'Multi-Step Registration', Component: MultiStepRegistration },
  { id: 'profile', label: 'Student Profile Editor', Component: StudentProfileEditor },
];

export default function App() {
  const [active, setActive] = useState('counter');
  const [visited, setVisited] = useState(['counter']);
  return <main className="app-shell">
    <header className="hero-card">
      <div className="hero-copy"><p className="hero-kicker"><span className="hero-seal">✳</span> EMERALD CAMPUS <span className="kicker-line" /></p><h1>Week 13:<br /><em>React Forms</em></h1><p className="hero-intro">A thoughtful collection of form patterns, student tools, and hands-on practice.</p>
        <div className="hero-student"><span className="hero-avatar">RA</span><span><strong>AKHMADALIEV RUZIBOY</strong><small>ID 202539434 · Web Programming (K0126_002)</small></span><span className="passport-stamp">STUDENT<br />PASSPORT</span></div>
      </div>
      <svg className="hero-leaf-art" viewBox="0 0 300 350" fill="none" aria-hidden="true"><path d="M262 344C245 247 226 161 119 47M225 250c-55-6-91-37-101-79 49 3 82 24 101 79ZM202 178c-8-55 8-96 50-126 14 48-2 89-50 126ZM175 121c-45-12-71-42-76-83 40 9 66 33 76 83ZM240 298c-48-19-69-49-67-89 42 16 63 43 67 89Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M262 344c7-57 19-100 37-130M256 294c-36-2-62-19-75-49 35 0 59 14 75 49ZM282 243c-3-33 7-58 31-78 8 29-2 54-31 78Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
      <span className="hero-orbit orbit-one" /><span className="hero-orbit orbit-two" /><span className="hero-glow" />
    </header>
    <section className="welcome-strip"><span className="welcome-icon">✦</span><p><strong>Your practice studio is ready.</strong> Explore each form, try its interactions, and inspect the complete source code.</p><span className="welcome-issue">ISSUE 13 · STUDENT</span></section>
    <div className="section-intro"><div><p className="section-kicker">YOUR WORKBOOK</p><h2>Choose a practice</h2></div><p>Six small steps toward confident forms.</p></div>
    <nav className="screen-nav" aria-label="Week 13 form practices" role="tablist">{screens.map((screen, index) => <button id={`tab-${screen.id}`} type="button" role="tab" aria-controls={`panel-${screen.id}`} aria-selected={active === screen.id} className={`screen-tab${active === screen.id ? ' active' : ''}`} key={screen.id} onClick={() => { setActive(screen.id); setVisited(current => current.includes(screen.id) ? current : [...current, screen.id]); }}><span className="tab-number">{String(index + 1).padStart(2, '0')}</span><span className="tab-title">{screen.label}</span><span className="tab-arrow" aria-hidden="true">↗</span></button>)}</nav>
    <div className="screen-content">{screens.map(({ id, Component }) => visited.includes(id) && <div key={id} id={`panel-${id}`} className="screen-panel" role="tabpanel" aria-labelledby={`tab-${id}`} tabIndex="0" hidden={id !== active}><Component /></div>)}</div>
    <footer className="page-footer"><span>✳ EMERALD CAMPUS · WEEK 13</span><span>Web Programming · Practice studio</span></footer>
  </main>;
}
