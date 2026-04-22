import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { categories } from "../data/categories";
import { Category } from "../types/flashcard";

interface CategoryStats {
  studied: number;
  correct: number;
  incorrect: number;
}

interface AppState {
  wrongCardIds: string[];
  statsByCategory: Record<Category, CategoryStats>;
}

type Action =
  | { type: "MARK_WRONG"; cardId: string }
  | { type: "CLEAR_WRONG" }
  | { type: "RECORD_RESULT"; category: Category; isCorrect: boolean };

interface FlashcardContextValue {
  state: AppState;
  markWrong: (cardId: string) => void;
  clearWrong: () => void;
  recordResult: (category: Category, isCorrect: boolean) => void;
}

const STORAGE_KEY = "chinese-flashcards-state";

const emptyCategoryStats = (): CategoryStats => ({
  studied: 0,
  correct: 0,
  incorrect: 0,
});

const createDefaultState = (): AppState => ({
  wrongCardIds: [],
  statsByCategory: Object.fromEntries(
    categories.map((category) => [category, emptyCategoryStats()]),
  ) as Record<Category, CategoryStats>,
});

const loadState = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return createDefaultState();
  try {
    const parsed = JSON.parse(saved) as AppState;
    return {
      wrongCardIds: parsed.wrongCardIds ?? [],
      statsByCategory: Object.fromEntries(
        categories.map((category) => [
          category,
          parsed.statsByCategory?.[category] ?? emptyCategoryStats(),
        ]),
      ) as Record<Category, CategoryStats>,
    };
  } catch {
    return createDefaultState();
  }
};

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "MARK_WRONG": {
      if (state.wrongCardIds.includes(action.cardId)) return state;
      return { ...state, wrongCardIds: [...state.wrongCardIds, action.cardId] };
    }
    case "CLEAR_WRONG":
      return { ...state, wrongCardIds: [] };
    case "RECORD_RESULT": {
      const current = state.statsByCategory[action.category];
      return {
        ...state,
        statsByCategory: {
          ...state.statsByCategory,
          [action.category]: {
            studied: current.studied + 1,
            correct: current.correct + (action.isCorrect ? 1 : 0),
            incorrect: current.incorrect + (action.isCorrect ? 0 : 1),
          },
        },
      };
    }
    default:
      return state;
  }
};

const FlashcardContext = createContext<FlashcardContextValue | undefined>(
  undefined,
);

export function FlashcardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  const value = useMemo<FlashcardContextValue>(
    () => ({
      state,
      markWrong: (cardId: string) => dispatch({ type: "MARK_WRONG", cardId }),
      clearWrong: () => dispatch({ type: "CLEAR_WRONG" }),
      recordResult: (category: Category, isCorrect: boolean) =>
        dispatch({ type: "RECORD_RESULT", category, isCorrect }),
    }),
    [state],
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <FlashcardContext.Provider value={value}>
      {children}
    </FlashcardContext.Provider>
  );
}

export const useFlashcards = () => {
  const context = useContext(FlashcardContext);
  if (!context) {
    throw new Error("useFlashcards must be used within FlashcardProvider");
  }
  return context;
};
