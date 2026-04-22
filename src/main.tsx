import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { FlashcardProvider } from "./state/FlashcardContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FlashcardProvider>
        <App />
      </FlashcardProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
