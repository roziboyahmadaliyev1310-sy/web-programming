import { useEffect, useState } from 'react';
import { useAbortableRequest } from '../useAbortableRequest.js';

const fields = ['name', 'username', 'id', 'email', 'phone', 'company', 'website', 'address'];

export default function UserExercise() {
  const [id, setId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const makeController = useAbortableRequest();

  useEffect(() => {
    const controller = makeController();
    async function loadUser() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`User request returned ${response.status}.`);
        setUser(await response.json());
      } catch (requestError) {
        if (requestError.name === 'AbortError') return;
        setUser(null);
        setError(requestError.message || 'Could not load this user.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadUser();
    return () => controller.abort();
  }, [id, makeController]);

  const address = user?.address
    ? `${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`
    : '';

  return (
    <div className="user-exercise">
      <div className="user-buttons" aria-label="Select JSONPlaceholder user">
        {Array.from({ length: 8 }, (_, index) => index + 1).map(number => <button className={`chip${id === number ? ' selected' : ''}`} type="button" key={number} aria-pressed={id === number} onClick={() => setId(number)}>User #{number}</button>)}
      </div>
      {loading && <p className="message" role="status">Loading user #{id}…</p>}
      {error && <p className="message error" role="alert">{error}</p>}
      {!loading && user && <dl className="user-facts">{fields.map(field => {
        const value = field === 'company' ? user.company?.name : field === 'address' ? address : user[field];
        return <div key={field}><dt>{field}</dt><dd>{value || 'Not provided'}</dd></div>;
      })}</dl>}
    </div>
  );
}
