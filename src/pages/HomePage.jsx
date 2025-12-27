import Links from "../components/Links";
import { MdFavoriteBorder } from "react-icons/md";
import { FiBook } from "react-icons/fi";
import { FiBookmark } from "react-icons/fi";

export default function HomePage() {
  return (
    <div className="flex gap-8 flex-col justify-start w-full">
      <h1 className="font-medium">Welcome to the Personal library app</h1>
      <div className="md:text-lg text-lg gap-3 flex flex-col">
        <p>
          This app is a personal book library built with React and the Google
          Books API. It allows you to search for books, add them to your
          library, and manage your reading progress. Your library is saved
          locally, so it remains available after refreshing the page.
        </p>

        <p>
          <strong>Search Page:</strong> Enter a keyword, title, or author to
          fetch books from Google Books. The search returns multiple results,
          but you add books to your library one at a time using the Add button.
        </p>

        <p>
          <strong>Favorite Page:</strong> Is a page that displays all the books
          that the user favorited.
        </p>

        <p>
          <strong>Library Page:</strong> Displays all saved books. You can mark
          books as favorites, mark them as currently reading, mark them to read
          later, or remove them from the library.
        </p>

        <p>
          <strong>Book Details via URL:</strong> Each book has a unique Google
          Books ID. You can view a book directly by clicking on the view details
          option on any book in your library or by placing its Google ID in the
          URL after
          <code>/library/</code>. For example:
          <code>/library/zyTCAlFPjgYC</code>. The app reads the ID from the URL,
          fetches that specific book, and displays its details.
        </p>

        <p className="flex flex-wrap items-center gap-2 justify-center">
          <strong>Icons:</strong>
          <MdFavoriteBorder />
          marks a book as a favorite, <FiBook /> marks a book as read, and{" "}
          <FiBookmark /> marks books you plan to read later.
        </p>
        <p className="mt-5 font-bold">
          Developed by:{" "}
          <span className="font-medium">Abdulrahman Al-Nachar</span>
        </p>
        <Links />
      </div>
    </div>
  );
}
