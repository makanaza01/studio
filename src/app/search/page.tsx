'use client'; 

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { MovieCard } from '@/components/MovieCard';
import { MOVIES } from '@/data/mock-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SearchX, Info, Loader2 } from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('query');
  
  const [filteredMovies, setFilteredMovies] = useState<Movie[] | null>(null);
  const [moviesVersion, setMoviesVersion] = useState(0);

  useEffect(() => {
    const handleMoviesUpdate = () => setMoviesVersion(v => v + 1);
    window.addEventListener('roflixMoviesChanged', handleMoviesUpdate);
    return () => window.removeEventListener('roflixMoviesChanged', handleMoviesUpdate);
  }, []);

  useEffect(() => {
    // This effect runs when the query or the underlying movie data changes.
    if (query) {
      const normalizedQuery = query.toLowerCase();
      const results = MOVIES.filter(movie =>
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.description.toLowerCase().includes(normalizedQuery) ||
        movie.category.some(cat => cat.toLowerCase().includes(normalizedQuery))
      );
      setFilteredMovies(results);
    } else {
      setFilteredMovies([]);
    }
  }, [query, moviesVersion]);

  // Render a loading state on the server and initial client render to avoid mismatch
  if (filteredMovies === null) {
    return (
        <div className="container mx-auto px-4 py-8 text-center font-headline text-lg flex justify-center items-center min-h-[50vh]">
            <Loader2 className="mr-2 h-6 w-6 animate-spin" />
            <span>Searching...</span>
        </div>
    );
  }

  if (!query) {
    return (
      <div className="text-center py-10 flex flex-col items-center">
        <Info className="w-16 h-16 text-primary mb-4" />
        <p className="text-xl text-muted-foreground font-headline">Please enter a search term.</p>
        <Button asChild variant="default" className="mt-6">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-8">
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
          <p className="text-xl text-muted-foreground font-headline">
            No results found for "{query}".
          </p>
          <p className="text-sm text-muted-foreground mt-2">Try a different search term or explore our categories.</p>
          <Button asChild variant="default" className="mt-6">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8 text-center font-headline text-lg">Loading search results...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
