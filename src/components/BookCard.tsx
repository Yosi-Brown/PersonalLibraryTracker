import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { memo } from 'react';

import { useBooks, type Book } from '@/context/BooksContext';
import { X } from 'lucide-react';

const BookCardComponent = (book: Book) => {
  return (
    <Card className="relative w-full max-w-sm overflow-hidden pt-0">
      <div className="absolute inset-0 aspect-square opacity-50 mix-blend-color" />
      <img
        src={book.img}
        alt={book.title}
        title={book.title}
        className="relative aspect-square w-full object-cover"
      />
      <CardHeader>
        <CardTitle>{book.title}</CardTitle>
        <CardDescription>Authors: {book.authors.join(', ')}</CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-between">
        <AddOrRemoveButton book={book} />
        {book.description ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" disabled={!book.description}>
                <span>Book Detail</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              size="sm"
              className="max-h-[80vh] overflow-y-auto"
            >
              <AlertDialogHeader>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-1 top-1 border-none shadow-none bg-transparent"
                  asChild
                >
                  <AlertDialogCancel>
                    <X className="h-4 w-4" />
                  </AlertDialogCancel>
                </Button>
                <AlertDialogTitle>{book.title}</AlertDialogTitle>
                <AlertDialogDescription>
                  {book.description}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Go Back</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </CardFooter>
    </Card>
  );
};

export const BookCard = memo(BookCardComponent);

function AddOrRemoveButton({ book }: { book: Book }) {
  const { addBook, removeBook, wishList, page } = useBooks();

  const isInWishList = wishList.some((b) => b.id === book.id);
  const isWishlistPage = page === 'wishlist';

  // Search page
  if (!isWishlistPage) {
    return (
      <Button onClick={() => addBook(book)} disabled={isInWishList}>
        {isInWishList ? '✓ Saved' : 'Add to Wish List'}
      </Button>
    );
  }

  // Wishlist page
  return (
    <Button variant="destructive" onClick={() => removeBook(book.id)}>
      Remove from Wish List
    </Button>
  );
}
