import { useState } from "react";
import useAPI from "../hooks/useAPI";
import SearchResults from "../components/SearchResults";

export default function SearchPage() {
  const [term, setTerm] = useState("");
  const { data, error, isLoading, searchBooks } = useAPI();

  const parseBook = (item) => {
    return {
      id: item.id,
      title: item.volumeInfo?.title || "no title",
      authors: item.volumeInfo?.authors || [],
      thumbnail: item.volumeInfo?.imageLinks?.thumbnail || "",
      published: item.volumeInfo?.publishedDate || "",
      isFavorite: false,
      read: false,
      toRead: false
    };
  };

  function handleSubmit(e) {
    e.preventDefault();
    console.log("submitted successfully");
    searchBooks(term);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <h1>Search Page</h1>
        <form onSubmit={handleSubmit}>
          <div className="flex gap-2 flex-col md:flex-row justify-center items-center">
            <label className="text-xl font-semibold">Search Term: </label>
            <input
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search for books using this search bar... "
              className="md:w-4/10 w-8/10 p-1 px-4 rounded-lg border"
            />
            <button
              type="submit"
              className=" rounded-lg h-9 flex justify-center items-center"
            >
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
      <div className="flex flex-col justify-center items-center text-2xl font-bold mt-8">
        {isLoading && <p>Loading...</p>}
        {error && <p>error: {error}</p>}
      </div>

      <div className="flex flex-row flex-wrap justify-start">
        {data.map((item) => {
          const book = parseBook(item);
          return <SearchResults key={book.id} book={book} />;
        })}
      </div>
    </>
  );
}
