import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [library, setLibrary] = useLocalStorage("library", []);

  const addItem = (item) => {
    setLibrary((prev) => {
      const exist = prev.some((a) => a.id === item.id);
      if (exist) return prev;
      return [...prev, item];
    });
  };

  const removeItem = (id) => {
    setLibrary((prev) => prev.filter((a) => a.id !== id));
  };

  const toggleFavorite = (id) => {
    setLibrary((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isFavorite: !a.isFavorite } : a))
    );
  };
  const toggleRead = (id) => {
    setLibrary((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: !a.read } : a))
    );
  };
  const toggleToRead = (id) => {
    setLibrary((prev) =>
      prev.map((a) => (a.id === id ? { ...a, toRead: !a.toRead } : a))
    );
  };

  const value = {
    library,
    addItem,
    removeItem,
    toggleFavorite,
    toggleRead,
    toggleToRead
  };

  return (
    <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
  );
};

export default LibraryContext;
