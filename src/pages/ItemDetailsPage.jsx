import { useParams } from "react-router-dom";
import useAPI from "../hooks/useAPI";
import useLibrary from "../hooks/useLibrary";
import { useEffect } from "react";
import { MdFavorite } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";
import { FiBook } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa6";
import { FiBookmark } from "react-icons/fi";

export default function ItemDetailsPage() {
  const {
    addItem,
    removeItem,
    toggleFavorite,
    library,
    toggleRead,
    toggleToRead,
  } = useLibrary();
  const { data, error, isLoading, searchBookByID } = useAPI();
  const { id } = useParams();

  useEffect(() => {
    if (data?.id === id) {
      return;
    } else if (id) {
      searchBookByID(id);
    }
  }, [id]);

  const parseBook = (item) => {
    const libraryItem = library.find((book) => book.id === item.id);
    return {
      id: item.id,
      title: item.volumeInfo?.title || "No title",
      authors: item.volumeInfo?.authors || [],
      thumbnail: item.volumeInfo?.imageLinks?.thumbnail || "",
      description: item.volumeInfo?.description || "",
      published: item.volumeInfo?.publishedDate || "",
      categories: item.volumeInfo?.categories || [],
      pageCount: item.volumeInfo?.pageCount || null,
      language: item.volumeInfo?.language || "",
      previewLink: item.volumeInfo?.previewLink || "",
      isFavorite: libraryItem?.isFavorite || false,
      read: libraryItem?.read || false,
      toRead: libraryItem?.toRead || false,
    };
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data || !data.id) return null;

  const book = parseBook(data);
  const maxCharPublished = (text, max = 4) => {
    return text.length > max ? text.slice(0, max) : text;
  };

  const stripHtml = (html) => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent || "";
  };

  return (
    <div className="flex flex-col gap-3 justify-center items-center">
      <h1>{book.title}</h1>

      {book.thumbnail && (
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-60 h-80  bg-white rounded-xl flex items-center justify-center p-3 flex-col"
        />
      )}

      <div className="flex flex-col gap-1">
        <h2>
          <strong>Title: </strong>
          {book.title}
        </h2>
        <p>
          <strong>Author: </strong>
          {book.authors.join(", ")}
        </p>
        <p>
          <strong>Published Date: </strong>
          {maxCharPublished(book.published)}
        </p>
        <p className="text-xl mt-5">
          <strong>Description: </strong>
          {stripHtml(book.description)}
        </p>
      </div>

      <div>
        <div className="flex flex-row gap-4 mt-5 no-underline">
          <p>
            <span className="font-semibold">Categories: </span>
            {book.categories[0]}
          </p>
          <p>
            <span className="font-semibold">Pages: </span>
            {book.pageCount}
          </p>
          <p>
            <span className="font-semibold">Language: </span>
            {book.language}
          </p>
          {book.previewLink && (
            <p className="underline">
              <a href={book.previewLink}>Preview Link</a>
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-row gap-1">
        {library.find((item) => item.id == book.id) ? (
          <button onClick={() => removeItem(book.id)} className="text-xs">
            Remove from library
          </button>
        ) : (
          <button onClick={() => addItem(book)} className="text-xs">
            Add to library
          </button>
        )}

        <button
          onClick={() => toggleFavorite(id)}
          className=" flex flex-col items-center justify-center"
        >
          {book.isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
        </button>
        <button
          onClick={() => toggleRead(id)}
          className=" flex flex-col items-center justify-center"
        >
          {book.read ? <FaBookOpen /> : <FiBook />}
        </button>
        <button
          onClick={() => toggleToRead(id)}
          className=" flex flex-col items-center justify-center"
        >
          {book.toRead ? <FaBookmark /> : <FiBookmark />}
        </button>
      </div>
    </div>
  );
}
