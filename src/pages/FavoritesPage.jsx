import LibraryItem from "../components/LibraryItem";
import useLibrary from "../hooks/useLibrary";


export default function FavoritesPage() {
  const { library } = useLibrary();

  if (library.filter((item) => item.isFavorite).length === 0) {
    return (
      <div className="flex flex-col justify-center items-center text-lg">
        <p>Favourites is empty, there is nothing to display.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 ">
      <h1>Your Favorite Books:</h1>
      <div className="flex flex-row flex-wrap justify-start ">
        {library
          .filter((item) => item.isFavorite)
          .map((book) => (
            <LibraryItem key={book.id} book={book} />
          ))}
      </div>
    </div>
  );
}
