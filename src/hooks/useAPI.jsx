import { useState } from "react";

const url = "https://www.googleapis.com/books/v1/volumes";

const useAPI = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const searchBooks = async (term) => {
    if (!term) return;
    setIsLoading(true);
    setError(null);

    const query = encodeURIComponent(term);
    try {
      const response = await fetch(`${url}?q=${query}`);
      if (!response.ok) {
        throw new Error("search failed");
      }
      const results = await response.json();
      setData(results.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  const searchBookByID = async (term) => {
    if (!term) return;
    setIsLoading(true);
    setError(null);

    const query = term;
    try {
      // https://www.googleapis.com/books/v1/volumes/{BOOK_ID}
      const response = await fetch(`${url}/${query}`);
      if (!response.ok) {
        throw new Error("search failed");
      }
      const results = await response.json();
      setData(results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { data,  error, isLoading, searchBooks, searchBookByID };
};

export default useAPI;
