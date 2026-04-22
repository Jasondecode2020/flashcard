import { useMemo, useState } from "react";
import { Flashcard } from "../types/flashcard";
import { useFlashcards } from "../state/FlashcardContext";

interface Props {
  title: string;
  cards: Flashcard[];
  showRedoActions?: boolean;
  emptyMessage: string;
}

export function FlashcardSession({
  title,
  cards,
  showRedoActions = false,
  emptyMessage,
}: Props) {
  const { markWrong, recordResult, clearWrong } = useFlashcards();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = useMemo(() => cards[index], [cards, index]);
  const progress = cards.length > 0 ? `${index + 1} / ${cards.length}` : "0 / 0";

  const next = () => {
    setFlipped(false);
    setIndex((prev) => prev + 1);
  };

  if (cards.length === 0) {
    return (
      <section className="panel">
        <h2>{title}</h2>
        <p>{emptyMessage}</p>
      </section>
    );
  }

  if (!card) {
    return (
      <section className="panel">
        <h2>{title}</h2>
        <p>Round complete. Great work.</p>
        {showRedoActions ? (
          <button className="btn secondary" onClick={clearWrong}>
            Reset wrong answers list
          </button>
        ) : null}
      </section>
    );
  }

  const handleResult = (isCorrect: boolean) => {
    recordResult(card.category, isCorrect);
    if (!isCorrect) {
      markWrong(card.id);
    }
    next();
  };

  return (
    <section className="panel">
      <h2>{title}</h2>
      <p className="muted">Progress: {progress}</p>
      <button className="card" onClick={() => setFlipped((prev) => !prev)}>
        {flipped ? card.english : card.chinese}
      </button>
      {flipped ? (
        <div className="actions-row">
          <button className="btn success" onClick={() => handleResult(true)}>
            I got it right
          </button>
          <button className="btn danger" onClick={() => handleResult(false)}>
            I got it wrong
          </button>
        </div>
      ) : (
        <p className="muted">Click the card to flip and reveal English.</p>
      )}
      {showRedoActions ? (
        <button className="btn secondary" onClick={clearWrong}>
          Reset wrong answers list
        </button>
      ) : null}
    </section>
  );
}
