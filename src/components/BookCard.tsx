import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from './ui/card';
import { Button } from './ui/button';
import { PlusIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from './ui/alert-dialog';

type Book = {
  id: string;
  title: string;
  authors: string[];
  img: string;
  description: string;
};
export function BookCard(book: Book) {
  function addToLibrary(id: string) {
    // TODO
    console.log(id);
  }
  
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
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">
              <PlusIcon data-icon="inline-start" />
              <span>Description</span>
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
              <AlertDialogAction onClick={() => addToLibrary(book.id)}>
                Add to Library
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button onClick={() => addToLibrary(book.id)}>Add to Library</Button>
      </CardFooter>
    </Card>
  );
}
