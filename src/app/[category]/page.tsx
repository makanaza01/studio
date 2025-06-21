'use client';

import { useState, useEffect } from 'react';
import { MovieCard } from '@/components/MovieCard';
import { MOVIES, CATEGORIES, slugify } from '@/data/mock-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, SearchX } from 'lucide-react';

interface CategoryPageProps {
  params: {
    category: string; // This will be the slugified category name
  };
}

// Helper function to get the display name of a category from its slug
function getCategoryDisplayName(slug: string): string {
  const foundCategory = CATEGORIES.find(cat => slugify(cat) === slug);
  if (foundCategory) {
    return foundCategory;
  }
  // Fallback for slugs that might not perfectly match CATEGORIES array
  return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const categorySlug = params.category;
  const categoryDisplayName = getCategoryDisplayName(categorySlug);

  useEffect(() => {
    document.title = `${categoryDisplayName} - Roflix`;
  }, [categoryDisplayName]);

  useEffect(() => {
    const filterMovies = () => {
      let movies: Movie[];

      if (categoryDisplayName === "Top Rated") {
        movies = MOVIES.filter(movie => movie.rating >= 6.8)
                              .sort((a, b) => b.rating - a.rating);
      } else if (categoryDisplayName === "Coming Soon") {
        movies = MOVIES.filter(movie => movie.category.includes("Coming Soon"))
                              .sort((a, b) => a.year - b.year);
      } else {
        movies = MOVIES.filter(movie => 
          movie.category.some(cat => slugify(cat) === categorySlug)
        );
      }
      setFilteredMovies(movies);
    };

    filterMovies();

    // Listen for changes to the movie list and re-filter
    window.addEventListener('roflixMoviesChanged', filterMovies);
    return () => {
      window.removeEventListener('roflixMoviesChanged', filterMovies);
    };
  }, [categorySlug, categoryDisplayName]);


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8 flex items-center">
        <Button variant="outline" size="icon" className="mr-4 shrink-0" asChild>
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Back to Home</span>
          </Link>
        </Button>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          {categoryDisplayName}
        </h1>
      </div>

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
            No movies or shows found in the "{categoryDisplayName}" category yet.
          </p>
          <Button asChild variant="default" className="mt-6">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
