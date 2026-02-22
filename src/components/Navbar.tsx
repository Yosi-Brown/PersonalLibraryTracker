import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useBooks } from '@/context/BooksContext';

export function Navbar() {
  const { page, setPage } = useBooks();
  return (
    <div className="flex h-16 w-full border-b items-center justify-center">
      <ToggleGroup
        variant="outline"
        type="single"
        defaultValue={page}
        onValueChange={setPage}
      >
        <ToggleGroupItem value="search" aria-label="Toggle search">
          Search
        </ToggleGroupItem>
        <ToggleGroupItem value="wishlist" aria-label="Toggle wishlist">
          Wish List
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
