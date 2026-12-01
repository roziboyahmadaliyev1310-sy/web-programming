// Small pill label, e.g. "OFFICIAL HOMEWORK · SLIDE 37".
export default function Badge({ children, tone = 'orange' }) {
  return <span className={`badge${tone === 'green' ? ' green' : ''}`}>{children}</span>;
}
