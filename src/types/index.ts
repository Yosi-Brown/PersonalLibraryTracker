/**
 * Core Business Types
 */
export interface Book {
  id: string;
  title: string;
  authors: string[];
  img: string;
  description: string;
}

/**
 * Google Books API Response Types
 */
export interface GoogleBooksVolumeInfo {
  title: string;
  authors?: string[];
  description?: string;
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
  [key: string]: unknown;
}

export interface GoogleBooksItem {
  id: string;
  volumeInfo: GoogleBooksVolumeInfo;
  [key: string]: unknown;
}

export interface GoogleBooksApiResponse {
  items?: GoogleBooksItem[];
  totalItems: number;
  [key: string]: unknown;
}

/**
 * View Types
 */
export type ViewType = 'search' | 'wishlist';
