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
  // AlertDialogAction,
} from '@/components/ui/alert-dialog';

import { useBooks, type Book } from '@/context/BooksContext';

export function BookCard(book: Book) {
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
        {/* <Button
          onClick={() => addBook(book)}
          disabled={wishList.some((b) => b.id === book.id)}
        >
          Add to Wish List
        </Button> */}
        {book.description ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" disabled={!book.description}>
                <span>Book Detail</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>{book.title}</AlertDialogTitle>
                <AlertDialogDescription>
                  {book.description}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Go Back</AlertDialogCancel>
                {/* <AlertDialogAction
                disabled={wishList.some((b) => b.id === book.id)}
                onClick={() => addBook(book)}
              >
                Add to Library
              </AlertDialogAction> */}
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </CardFooter>
    </Card>
  );
}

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
