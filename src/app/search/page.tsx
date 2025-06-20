'use client'; // Required for useSearchParams

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MovieCard } from '@/components/MovieCard';
import { MOVIES } from '@/data/mock-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SearchX } from 'lucide-react';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('query');

  if (!query) {
    return (
      <div className="text-center py-10">
        <p className="text-xl text-muted-foreground">Please enter a search term.</p>
        <Link href="/" className="mt-4 inline-block">
            <Button variant="default">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const filteredMovies = MOVIES.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.description.toLowerCase().includes(query.toLowerCase()) ||
    movie.category.some(cat => cat.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
        Search Results for: <span className="text-primary">{query}</span>
      </h1>

      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredMovies.map((movie: Movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 flex flex-col items-center">
          <SearchX className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">
            No results found for "{query}".
          </p>
          <Link href="/" className="mt-6 inline-block">
            <Button variant="default">Back to Home</Button>
          </Link>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8 text-center">Loading search results...</div>}>
      <SearchResults />
    </Suspense>
  );
}
