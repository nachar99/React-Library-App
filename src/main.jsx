import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { LibraryProvider } from "./context/LibraryContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <LibraryProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </LibraryProvider>
    </ThemeProvider>
  </StrictMode>
);
