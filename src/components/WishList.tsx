import { useBooks } from '@/context/BooksContext';
import { BookCard } from '@/components/BookCard';
import { LoadingSpinner } from './LoadingSpinner';

export function WishList() {
  const { wishList, loading } = useBooks();

  if (loading) {
    return <LoadingSpinner />;
  }
  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-6 py-4">
        {wishList.length === 0 ? (
          <div className="w-full py-8 text-center text-gray-500">
            No books in your wishlist yet. Start by searching and adding some
            books!
          </div>
        ) : (
          wishList.map((book) => <BookCard key={book.id} {...book} />)
        )}
      </div>
    </div>
  );
}
