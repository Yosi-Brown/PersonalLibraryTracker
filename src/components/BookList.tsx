import { useBooks } from '@/context/BooksContext';
import { BookCard } from './BookCard';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';

export function BookList() {
  const { searchResults, loading, error } = useBooks();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="w-full">
      {error && <ErrorAlert message={error} />}
      <div className="flex flex-wrap gap-6 py-4">
        {searchResults.length === 0 ? (
          <div className="w-full py-8 text-center text-gray-500">
            No books found. Try searching for a different title or author.
          </div>
        ) : (
          searchResults.map((book) => <BookCard key={book.id} {...book} />)
        )}
      </div>
    </div>
  );
}
