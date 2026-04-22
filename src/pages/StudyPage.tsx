import { Link, useParams } from "react-router-dom";
import { FlashcardSession } from "../components/FlashcardSession";
import { cards } from "../data/cards";
import { categoryLabel } from "../data/categories";
import { Category } from "../types/flashcard";

export function StudyPage() {
  const { category } = useParams<{ category: Category }>();
  if (!category || !categoryLabel[category]) {
    return <p>Invalid category.</p>;
  }

  const filtered = cards.filter((card) => card.category === category);

  return (
    <div className="stack">
      <FlashcardSession
        title={`${categoryLabel[category]} Study`}
        cards={filtered}
        emptyMessage="No cards found for this category."
      />
      <div className="actions-row">
        <Link className="btn secondary" to={`/redo/${category}`}>
          Start Redo Mode
        </Link>
      </div>
    </div>
  );
}
