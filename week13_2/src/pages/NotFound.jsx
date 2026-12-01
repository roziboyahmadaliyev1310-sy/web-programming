import Card from '../components/Card.jsx';

// Shown for any #/path that is not one of the hub pages.
export default function NotFound({ path }) {
  return (
    <Card badge="404" title="Page not found" description={`Nothing lives at "${path}".`}>
      <a className="btn" href="#/">Back to the Week 13_2 hub</a>
    </Card>
  );
}
