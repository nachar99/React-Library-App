import useLibrary from "../hooks/useLibrary";
import { Link } from "react-router-dom";

export default function SearchResults({ book }) {
  const { addItem } = useLibrary();

  const { id, title, authors, thumbnail, published } = book;
  const maxChar = (text, max = 40) => {
    return text.length > max ? text.slice(0, max) + "..." : text;
  };
  const maxCharPublished = (text, max = 4) => {
    return text.length > max ? text.slice(0, max) : text;
  };

  return (
    <div className="sm:w-6/12 md:w-6/12 xl:w-4/12 w-12/12 h-full flex flex-col items-center justify-around sm:justify-center flex-wrap gap-4 py-10">
      <div className="w-48 h-60 bg-white rounded-xl flex items-center justify-center p-3 flex-col">
        {thumbnail && <img src={thumbnail} alt={maxChar(title)} />}
      </div>
      <div className="gap-1 text-lg">
        <h3 className="font-semibold">{maxChar(title)}</h3>
        <p>
          <span className="font-bold">Author:</span>{" "}
          {maxChar(authors.join(", "))}
        </p>
        <p>{maxCharPublished(published)}</p>
      </div>
      <div>
        <button onClick={() => addItem(book)}>Add to Library</button>
      </div>
      <div className="-mt-2">
        <Link to={`/library/${id}`}>
          <span className="underline text[#363cb5]">Read more...</span>
        </Link>
      </div>
    </div>
  );
}
