import "./App.css";
import Navigation from "./components/Navigation";
import { Routes, Route } from "react-router";
import LibraryPage from "./pages/LibraryPage";
import SearchPage from "./pages/SearchPage";
import FavoritesPage from "./pages/FavoritesPage";
import ItemDetailsPage from "./pages/ItemDetailsPage";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";
import useTheme from "./hooks/useTheme";
import { useEffect } from "react";

function App() {
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);
  return (
    <>
      <div className="flex gap-4 flex-col">
        <div className="mb-15">
          <Navigation />
        </div>

        <div>
          <button
            onClick={() => {
              toggleTheme();
            }}
          >
            {theme === "light"
              ? "Swtich to Dark mode."
              : "Switch to Light mode."}
          </button>
        </div>

        <div>
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/library" element={<LibraryPage />}></Route>
            <Route path="/search" element={<SearchPage />}></Route>
            <Route path="/favorites" element={<FavoritesPage />}></Route>
            <Route path="/library/:id" element={<ItemDetailsPage />}></Route>
            <Route path="*" element={<ErrorPage />}></Route>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
