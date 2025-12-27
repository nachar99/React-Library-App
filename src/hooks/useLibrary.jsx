import { useContext } from "react";
import LibraryContext from "../context/LibraryContext";

const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error("useLibrary must be used within a LibraryProvider");
  }

  return context;
};

export default useLibrary;
