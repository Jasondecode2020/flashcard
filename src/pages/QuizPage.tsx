import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { categoryLabel } from "../data/categories";
import { cards } from "../data/cards";
import { useFlashcards } from "../state/FlashcardContext";
import { Category, Flashcard } from "../types/flashcard";

export function QuizPage() {
  const { category } = useParams<{ category: Category }>();
  const { recordResult, markWrong } = useFlashcards();
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState("");

  const questions = useMemo(
    () => cards.filter((card) => card.category === category),
    [category],
  );
  const question = questions[index];

  if (!category || !categoryLabel[category]) return <p>Invalid category.</p>;
  if (questions.length === 0) return <p>No quiz questions available.</p>;
  if (!question) {
    return (
      <section className="panel">
        <h2>{categoryLabel[category]} Quiz</h2>
        <p>Quiz complete.</p>
      </section>
    );
  }

  const next = () => {
    setTextAnswer("");
    setFeedback(null);
    setIndex((prev) => prev + 1);
  };

  const handleResult = (card: Flashcard, isCorrect: boolean) => {
    recordResult(card.category, isCorrect);
    if (!isCorrect) markWrong(card.id);
    setFeedback(
      isCorrect
        ? "Correct!"
        : `Incorrect. Correct answer: "${card.english}".`,
    );
  };

  return (
    <section className="panel">
      <h2>{categoryLabel[category]} Quiz</h2>
      <p className="muted">
        Question {index + 1} / {questions.length}
      </p>
      <h3 className="prompt">{question.chinese}</h3>

      {question.quiz.type === "multiple-choice" ? (
        <div className="category-list">
          {(question.quiz.options ?? []).map((option) => (
            <button
              key={option}
              className="btn"
              disabled={feedback !== null}
              onClick={() =>
                handleResult(
                  question,
                  option.toLowerCase() === question.english.toLowerCase(),
                )
              }
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <form
          className="fill-form"
          onSubmit={(event) => {
            event.preventDefault();
            handleResult(
              question,
              textAnswer.trim().toLowerCase() === question.english.toLowerCase(),
            );
          }}
        >
          <input
            value={textAnswer}
            onChange={(event) => setTextAnswer(event.target.value)}
            placeholder="Type the English meaning"
            disabled={feedback !== null}
          />
          <button className="btn" type="submit" disabled={feedback !== null}>
            Check
          </button>
        </form>
      )}

      {feedback ? <p className="feedback">{feedback}</p> : null}
      <button className="btn secondary" onClick={next} disabled={feedback === null}>
        Next
      </button>
    </section>
  );
}
