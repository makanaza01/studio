
import { MovieCard } from '@/components/MovieCard';
import { MOVIES, CATEGORIES, slugify } from '@/data/mock-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';

interface CategoryPageProps {
  params: {
    category: string; // This will be the slugified category name
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((categoryName) => ({
    category: slugify(categoryName),
  }));
}

function getCategoryDisplayName(slug: string): string {
  const foundCategory = CATEGORIES.find(cat => slugify(cat) === slug);
  if (foundCategory) {
    return foundCategory;
  }
  // Fallback for slugs that might not perfectly match CATEGORIES array,
  // e.g. if a slug was manually entered or from an old link.
  return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categorySlug = params.category;
  const categoryDisplayName = getCategoryDisplayName(categorySlug);

  let filteredMovies: Movie[];

  if (categoryDisplayName === "Top Rated") {
    filteredMovies = MOVIES.filter(movie => movie.rating >= 6.8)
                           .sort((a, b) => b.rating - a.rating);
  } else {
    filteredMovies = MOVIES.filter(movie => 
      movie.category.some(cat => slugify(cat) === categorySlug)
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8 flex items-center">
        <Link href="/" asChild>
          <Button variant="outline" size="icon" className="mr-4">
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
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
        <div className="text-center py-10">
          <p className="text-xl text-muted-foreground">
            No movies or shows found in the "{categoryDisplayName}" category.
          </p>
          <Link href="/" className="mt-4 inline-block">
            <Button variant="default">Back to Home</Button>
          </Link>
        </div>
      )}
    </div>
  );
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryDisplayName = getCategoryDisplayName(params.category);
  return {
    title: `${categoryDisplayName} - Roflix`,
    description: `Browse ${categoryDisplayName} movies and TV shows on Roflix.`,
  };
}
