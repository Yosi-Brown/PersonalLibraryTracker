/**
 * API Configuration & Constants
 */
export const API_CONFIG = {
  GOOGLE_BOOKS_API_BASE: 'https://www.googleapis.com/books/v1/volumes',
  STORAGE_KEY: 'WishList',
  DEBOUNCE_DELAY_MS: 300,
} as const;

/**
 * UI Constants
 */
export const UI_MESSAGES = {
  NO_BOOKS_FOUND:
    'No books found. Try searching for a different title or author.',
  NO_BOOKS_IN_WISHLIST:
    'No books in your wishlist yet. Start by searching and adding some books!',
  LOADING_BOOKS: 'Loading books...',
  SEARCH_ERROR: 'Search Error',
} as const;
