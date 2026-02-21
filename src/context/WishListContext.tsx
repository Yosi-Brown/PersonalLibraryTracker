// import { createContext, useState, useEffect, type ReactNode } from 'react';

// // הטיפוס שלך
// type Book = {
//   id: string;
//   title: string;
//   authors: string[];
//   img: string;
//   description: string;
// };

// // הגדרת המבנה של ה-Context
// interface BookContextType {
//     myBooks: Book[];
//     addBook: (book: Book) => void;
//     removeBook: (bookId: string) => void;
//     isBookInList: (bookId: string) => boolean;
// }

// export const BookContext = createContext<BookContextType | undefined>(undefined);

// export const BookProvider = ({ children }: { children: ReactNode }) => {
//   // טעינה ראשונית מה-LocalStorage (אם קיים)
//   const [myBooks, setMyBooks] = useState<Book[]>(() => {
//     const savedBooks = localStorage.getItem('my-favorite-books');
//     return savedBooks ? JSON.parse(savedBooks) : [];
//   });

//   // בכל פעם שהרשימה משתנה - נשמור ל-LocalStorage
//   useEffect(() => {
//     localStorage.setItem('my-favorite-books', JSON.stringify(myBooks));
//   }, [myBooks]);

//   const addBook = (book: Book) => {
//     setMyBooks((prev) => {
//       if (prev.find((b) => b.id === book.id)) return prev;
//       return [...prev, book];
//     });
//   };

//   const removeBook = (bookId: string) => {
//     setMyBooks((prev) => prev.filter((b) => b.id !== bookId));
//   };

//   const isBookInList = (bookId: string) => myBooks.some((b) => b.id === bookId);

//   return (
//     <BookContext.Provider value={{ myBooks, addBook, removeBook, isBookInList }}>
//       {children}
//     </BookContext.Provider>
//   );
// };