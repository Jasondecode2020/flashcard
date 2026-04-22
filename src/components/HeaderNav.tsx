import { Link } from "react-router-dom";

export function HeaderNav() {
  return (
    <header className="header-nav">
      <Link to="/" className="brand">
        Chinese Flashcards
      </Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/categories/study">Study</Link>
        <Link to="/categories/quiz">Quiz</Link>
        <Link to="/stats">Stats</Link>
      </nav>
    </header>
  );
}
