import { IoLibraryOutline } from "react-icons/io5";
import { Link } from "react-router";
import useLibrary from "../hooks/useLibrary";

export default function Navigation() {
  const { library } = useLibrary();
  return (
    <header className=" fixed top-0 left-0 flex flex-row justify-between sm:justify-around gap-1 sm:gap-8  items-center w-10/10 h-1/10 py-7 px-3 shadow-md ">
      <Link className="flex flex-row gap-1 items-center" to="/">
        <IoLibraryOutline className="text-sm sm:text-base md:text-xl" />
        <span className="text-sm sm:text-base md:text-2xl font-bold">Personal Library</span>
      </Link>

      <ul className="flex flex-row no-underline gap-2 sm:gap-8 justify-center items-center text-xs sm:text-base md:text-lg font-semibold">
        <li>
          <Link to="/library">My Library</Link>
        </li>
        <li>
          <Link to="/search">Search Books</Link>
        </li>
        <li>
          <Link to="favorites">Favorites</Link>
        </li>
      </ul>
      <ul className="flex flex-row no-underline gap-2 sm:gap-6 justify-center items-center">
        <li className="flex flex-col text-xs sm:text-sm md:text-base font-semibold">
          <span className="font-bold">
            {library.filter((book) => book.read).length}
          </span>
          Read:
        </li>
        <li className="flex flex-col 1 text-xs sm:text-sm md:text-base font-semibold">
          <span className="font-bold">
            {library.filter((book) => book.toRead).length}
          </span>
          To Read:
        </li>
      </ul>
    </header>
  );
}
