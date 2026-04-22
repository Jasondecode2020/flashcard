import { Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CategorySelectPage } from "./pages/CategorySelectPage";
import { StudyPage } from "./pages/StudyPage";
import { RedoPage } from "./pages/RedoPage";
import { QuizPage } from "./pages/QuizPage";
import { StatsPage } from "./pages/StatsPage";
import { HeaderNav } from "./components/HeaderNav";

export function App() {
  return (
    <div className="app-shell">
      <HeaderNav />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories/:mode" element={<CategorySelectPage />} />
          <Route path="/study/:category" element={<StudyPage />} />
          <Route path="/redo/:category" element={<RedoPage />} />
          <Route path="/quiz/:category" element={<QuizPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
