
'use client';

import { useState, useEffect } from 'react';
import { MovieCard } from '@/components/MovieCard';
import { getLikedMovieIds } from '@/lib/user-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Heart, Film, ChevronLeft } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminProvider';

export default function LikedPage() {
  const { movies } = useAdmin();
  const [likedMovies, setLikedMovies] = useState<Movie[]>([]);

  const fetchLikedMovies = () => {
    const likedIds = getLikedMovieIds();
    const liked = movies.filter(movie => likedIds.includes(movie.id));
    setLikedMovies(liked);
  };

  useEffect(() => {
    fetchLikedMovies();
    
    // Listen for changes to likes from other parts of the app
    const handleLikesChanged = () => fetchLikedMovies();
    window.addEventListener('roflixLikesChanged', handleLikesChanged);
    window.addEventListener('roflixMoviesChanged', handleLikesChanged); // also update if master list changes

    return () => {
      window.removeEventListener('roflixLikesChanged', handleLikesChanged);
      window.removeEventListener('roflixMoviesChanged', handleLikesChanged);
    };
  }, [movies]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8 flex items-center">
         <Button variant="outline" size="icon" className="mr-4 shrink-0" asChild>
            <Link href="/">
                <ChevronLeft className="h-5 w-5" />
                <span className="sr-only">Back to Home</span>
            </Link>
         </Button>
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary flex items-center">
          <Heart className="mr-3 h-8 w-8 fill-primary" />
          My Liked Videos
        </h1>
      </div>

      {likedMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {likedMovies.map((movie: Movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 flex flex-col items-center">
          <Film className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">You haven't liked any videos yet.</p>
          <p className="text-sm text-muted-foreground mt-2">Click the heart icon on a movie's page to add it to this list.</p>
           <Button asChild variant="default" className="mt-6">
            <Link href="/">Browse Movies</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
