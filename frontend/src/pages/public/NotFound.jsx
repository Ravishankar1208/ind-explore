import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · WRONG TURN</p>
      <h1>This path isn’t on the map.</h1>
      <Link className="primary-button" to="/">Back to JacExplore</Link>
    </main>
  );
}
