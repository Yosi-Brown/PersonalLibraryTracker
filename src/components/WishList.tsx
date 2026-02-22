import { useBooks } from '@/context/BooksContext';
import { BookCard } from '@/components/BookCard';

export function WishList() {
  const { wishList, loading } = useBooks();

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="flex flex-wrap gap-4">
      {wishList.length === 0 ? (
        <div>No books in wishlist</div>
      ) : (
        wishList.map((book) => <BookCard key={book.id} {...book} />)
      )}
    </div>
  );
}
