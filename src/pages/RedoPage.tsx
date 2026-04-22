import { useParams } from "react-router-dom";
import { FlashcardSession } from "../components/FlashcardSession";
import { categoryLabel } from "../data/categories";
import { cards } from "../data/cards";
import { useFlashcards } from "../state/FlashcardContext";
import { Category } from "../types/flashcard";

export function RedoPage() {
  const { category } = useParams<{ category: Category }>();
  const {
    state: { wrongCardIds },
  } = useFlashcards();

  if (!category || !categoryLabel[category]) {
    return <p>Invalid category.</p>;
  }

  const wrongCards = cards.filter(
    (card) => card.category === category && wrongCardIds.includes(card.id),
  );

  return (
    <FlashcardSession
      title={`${categoryLabel[category]} Redo`}
      cards={wrongCards}
      showRedoActions
      emptyMessage="No wrong cards yet. Finish a study round first."
    />
  );
}
