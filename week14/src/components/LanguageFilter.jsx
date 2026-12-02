import { NO_LANGUAGE } from '../lib/github.js';

export const ALL = 'all';

// Dropdown of the languages found in the repos, with how many repos use each one.
export default function LanguageFilter({ id, languages, total, value, onChange }) {
  return (
    <div className="filter">
      <label className="label" htmlFor={id}>Language</label>
      <select id={id} className="select" value={value} onChange={e => onChange(e.target.value)}>
        <option value={ALL}>All languages ({total})</option>
        {languages.map(([name, count]) => (
          <option key={name} value={name}>{name === NO_LANGUAGE ? 'No language' : name} ({count})</option>
        ))}
      </select>
    </div>
  );
}
