import { Link, useParams } from "react-router-dom";
import { categories, categoryLabel } from "../data/categories";

export function CategorySelectPage() {
  const { mode } = useParams<{ mode: "study" | "quiz" }>();
  const isStudy = mode === "study";

  return (
    <section className="panel">
      <h1>Category Selection</h1>
      <p>Select a category for {isStudy ? "study" : "quiz"} mode.</p>
      <div className="category-list">
        {categories.map((category) => (
          <Link
            key={category}
            className="btn"
            to={isStudy ? `/study/${category}` : `/quiz/${category}`}
          >
            {categoryLabel[category]}
          </Link>
        ))}
      </div>
      {isStudy ? (
        <p className="muted">
          Need extra practice? Use Redo mode from each study page.
        </p>
      ) : null}
    </section>
  );
}
