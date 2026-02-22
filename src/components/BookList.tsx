import { useBooks } from '@/context/BooksContext';
import { BookCard } from './BookCard';

export function BookList() {
  const { searchResults, loading } = useBooks();

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="flex flex-wrap gap-4">
      {searchResults.length === 0 ? (
        <div>No books found</div>
      ) : (
        searchResults.map((book) => <BookCard key={book.id} {...book} />)
      )}
    </div>
  );
}
