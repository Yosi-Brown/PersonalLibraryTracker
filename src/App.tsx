import { BookList } from '@/components/BookList';
import { useBooks } from './context/BooksContext';
import { WishList } from './components/WishList';

export function App() {
  const { page } = useBooks();

  return (
    <div className="h-screen">
      <div className="flex-row gap-4 lg:px-20">
        {page === 'search' ? (
          <div className="flex-1 overflow-auto">
            <BookList />
          </div>
        ) : (
          <div className="flex-1 overflow-auto">
            <WishList />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
