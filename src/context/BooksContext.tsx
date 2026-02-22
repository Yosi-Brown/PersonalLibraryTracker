import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {
  Book,
  ViewType,
  GoogleBooksItem,
  GoogleBooksApiResponse,
} from '@/types';
import { API_CONFIG } from '@/constants';

export type { Book, ViewType };

interface BooksContextType {
  page: string;
  setPage: (page: string) => void;
  searchResults: Book[];
  loading: boolean;
  error: string | null;
  wishList: Book[];
  searchBooks: (query: string) => Promise<void>;
  addBook: (book: Book) => void;
  removeBook: (id: string) => void;
}

const BooksContext = createContext<BooksContextType | undefined>(undefined);

const STORAGE_KEY = API_CONFIG.STORAGE_KEY;

const GOOGLE_BOOKS_API_BASE = API_CONFIG.GOOGLE_BOOKS_API_BASE;

export const BooksProvider = ({ children }: { children: ReactNode }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  const [page, setPage] = useState<string>('search');
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
      setError(null);

      const response = await fetch(
        `${GOOGLE_BOOKS_API_BASE}?q=${encodeURIComponent(query)}&key=${apiKey}`,
      );
      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data: GoogleBooksApiResponse = await response.json();

      if (!data.items || data.items.length === 0) {
        setSearchResults([]);
        return;
      }

      const mappedBooks: Book[] = data.items.map((item: GoogleBooksItem) => ({
        id: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors ?? [],
        img: item.volumeInfo.imageLinks?.thumbnail ?? '',
        description: item.volumeInfo.description ?? '',
      }));

      setSearchResults(mappedBooks);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Search failed:', err);
      setSearchResults([]);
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
        error,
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
