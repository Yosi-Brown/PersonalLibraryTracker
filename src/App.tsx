// import { ComponentExample } from "@/components/component-example";
import { BookCard } from './components/BookCard';

export function App() {
  // return <ComponentExample />;
  return (
    <div className="h-screen max-w-7xl mx-auto sm:py-10">
      <div className="flex gap-4">
        <BookCard
          id="hkjbdf"
          title="Book 1"
          authors={['Author 1']}
          img="https://books.google.com/books/content?id=AAjjRgAACAAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api"
          description="But what is the story behind what we see and read, and what are some little-known facts about the books, the films, the actors and the characters? This book contains 101 amazing facts which you most likely didn’t know!"
        />
      </div>
    </div>
  );
}

export default App;
