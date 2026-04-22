import { categories, categoryLabel } from "../data/categories";
import { useFlashcards } from "../state/FlashcardContext";
import { Category } from "../types/flashcard";

export function StatsPage() {
  const {
    state: { statsByCategory, wrongCardIds },
  } = useFlashcards();

  return (
    <section className="panel">
      <h1>Statistics</h1>
      <p className="muted">Tracked in browser storage.</p>
      <div className="stats-grid">
        {categories.map((category: Category) => {
          const stats = statsByCategory[category];
          const accuracy =
            stats.studied === 0
              ? 0
              : Math.round((stats.correct / stats.studied) * 100);
          return (
            <article className="stat-card" key={category}>
              <h3>{categoryLabel[category]}</h3>
              <p>Studied: {stats.studied}</p>
              <p>Correct: {stats.correct}</p>
              <p>Incorrect: {stats.incorrect}</p>
              <p>Accuracy: {accuracy}%</p>
            </article>
          );
        })}
      </div>
      <p>Cards currently marked wrong: {wrongCardIds.length}</p>
    </section>
  );
}
