export type Category =
  | "animals"
  | "food"
  | "verbs"
  | "vegetables"
  | "fruits";

export type QuizType = "multiple-choice" | "fill-in-the-blank";

export interface Flashcard {
  id: string;
  category: Category;
  chinese: string;
  english: string;
  quiz: {
    type: QuizType;
    options?: string[];
  };
}
