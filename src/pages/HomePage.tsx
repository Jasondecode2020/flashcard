import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <section className="panel">
      <h1>Learn Chinese Vocabulary</h1>
      <p>Choose a mode to start learning.</p>
      <div className="actions-row">
        <Link className="btn" to="/categories/study">
          Study Mode
        </Link>
        <Link className="btn" to="/categories/quiz">
          Quiz Mode
        </Link>
        <Link className="btn secondary" to="/stats">
          Stats Page
        </Link>
      </div>
    </section>
  );
}
