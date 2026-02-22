import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export interface Book {
  id: string;
  title: string;
  authors: string[];
  img: string;
  description: string;
}

interface BooksContextType {
  page: string;
  setPage: (page: string) => void;
  searchResults: Book[];
  loading: boolean;
  wishList: Book[];
  searchBooks: (query: string) => Promise<void>;
  addBook: (book: Book) => void;
  removeBook: (id: string) => void;
}

export type ViewType = 'search' | 'wishlist';

const BooksContext = createContext<BooksContextType | undefined>(undefined);

const STORAGE_KEY = 'WishList';

const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1/volumes';

export const BooksProvider = ({ children }: { children: ReactNode }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  const [page, setPage] = useState('search');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [wishList, setWishList] = useState<Book[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  // Sync wishlist with localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishList));
  }, [wishList]);

  const searchBooks = async (query: string) => {
    if (!query.trim()) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${GOOGLE_BOOKS_API_BASE}?q=${encodeURIComponent(query)}&key=${apiKey}`,
      );
      if (!response.ok) {
        throw new Error('API error');
      }

      const data = await response.json();
      //   console.log(data);

      const mappedBooks: Book[] = data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors ?? [],
        img: item.volumeInfo.imageLinks?.thumbnail ?? '',
        description: item.volumeInfo.description ?? '',
      }));

      setSearchResults(mappedBooks);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const addBook = (book: Book) => {
    setWishList((prev) => [...prev, book]);
  };

  const removeBook = (id: string) => {
    setWishList((prev) => prev.filter((book) => book.id !== id));
  };

  return (
    <BooksContext.Provider
      value={{
        page,
        setPage,
        searchResults,
        loading,
        searchBooks,
        addBook,
        removeBook,
        wishList,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
};

export const useBooks = () => {
  const context = useContext(BooksContext);
  if (!context) {
    throw new Error('useBooks must be used within BooksProvider');
  }
  return context;
};
