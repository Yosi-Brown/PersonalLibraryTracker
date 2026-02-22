import { BookList } from '@/components/BookList';
import { useBooks } from './context/BooksContext';
import { WishList } from './components/WishList';

export function App() {
  const { page } = useBooks();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="flex flex-col gap-4 px-4 py-6 lg:px-20 lg:py-8">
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
