import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useBooks } from '@/context/BooksContext';

export function Search() {
  const [search, setSearch] = useState('');
  const { searchBooks, page } = useBooks();

  if (page !== 'search') return null;

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!search.trim()) return;
    await searchBooks(search);
  };

  return (
    <div className="h-12 w-full">
      <form onSubmit={handleSearch}>
        <Field
          orientation="horizontal"
          className="mt-2 justify-center items-center"
        >
          <Input
            className="max-w-sm"
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button type="submit" disabled={!search.trim()}>
            Search Book
          </Button>
        </Field>
      </form>
    </div>
  );
}
