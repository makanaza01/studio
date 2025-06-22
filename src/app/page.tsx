'use client';

import Image from 'next/image';
import { MovieCard } from '@/components/MovieCard';
import { Zap, PlayCircle, Film, Rocket, ListVideo, Gift, Tv, Trash2, ThumbsDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getContinueWatchingIds, clearContinueWatching } from '@/lib/user-data';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAdmin } from '@/components/admin/AdminProvider';

export default function Home() {
  const { movies } = useAdmin();
  const [heroImageUrl, setHeroImageUrl] = useState('https://img.youtube.com/vi/-sWc9Y__Mkc/maxresdefault.jpg');
  const [continueWatching, setContinueWatching] = useState<Movie[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const handleContinueWatchingUpdate = () => {
        const ids = getContinueWatchingIds();
        const watchedMovies = ids
            .map(id => movies.find(movie => movie.id === id))
            .filter((movie): movie is Movie => !!movie);
        setContinueWatching(watchedMovies);
    };

    const handleHeroImageUpdate = () => {
      const storedHeroImage = localStorage.getItem('roflixHeroImageUrl');
      setHeroImageUrl(storedHeroImage || 'https://img.youtube.com/vi/-sWc9Y__Mkc/maxresdefault.jpg');
    };
    
    // Initial data load
    handleContinueWatchingUpdate();
    handleHeroImageUpdate();

    // Listen for events to update the UI
    // 'roflixMoviesChanged' is handled by the provider state change
    window.addEventListener('roflixHeroImageChanged', handleHeroImageUpdate);
    window.addEventListener('roflixContinueWatchingChanged', handleContinueWatchingUpdate);
    
    // Cleanup listeners on component unmount
    return () => {
      window.removeEventListener('roflixHeroImageChanged', handleHeroImageUpdate);
      window.removeEventListener('roflixContinueWatchingChanged', handleContinueWatchingUpdate);
    };
  }, [movies]); // Rerun when the global movie list changes
  
  const handleClearContinueWatching = () => {
    clearContinueWatching();
    toast({
      title: "History Cleared",
      description: "Your 'Continue Watching' list has been cleared.",
    });
  };

  const trendingMovies = movies
    .filter(movie => movie.isFeatured)
    .sort((a, b) => {
      if (a.id === 'bloody-slasher') return -1;
      if (b.id === 'bloody-slasher') return 1;
      if (a.id === 'the-caller-part-1') return -1;
      if (b.id === 'the-caller-part-1') return 1;
      if (a.id === 'jeff-the-killer') return -1;
      if (b.id === 'jeff-the-killer') return 1;
      return 0;
    });

  const shows = movies.filter(movie => movie.type === 'Show');
  const sciFiMovies = movies.filter(movie => Array.isArray(movie.category) && movie.category.includes('Sci-Fi'));
  const holidayMovies = movies.filter(movie => Array.isArray(movie.category) && movie.category.includes('Holidays'));
  const worstMovies = movies.filter(movie => Array.isArray(movie.category) && movie.category.includes('Worst Movie of the Year'));
  const heroMovie = movies.find(m => m.id === 'final-destination');

  return (
    <div className="space-y-12 md:space-y-16 pb-12">
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] w-full flex items-end justify-start text-left bg-gradient-to-t from-background via-black/20 to-transparent">
        <Image
          src={heroImageUrl} 
          alt="Final Destination Poster"
          fill
          priority
          className="object-cover object-top opacity-30"
          data-ai-hint="movie hero"
        />
        {heroMovie && (
          <div className="relative z-10 p-4 md:p-8 lg:p-12 container mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg max-w-2xl">
              {heroMovie.title}
            </h1>
            <p className="mt-4 text-lg text-white/80 drop-shadow-md max-w-xl">
              {heroMovie.description}
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              {(heroMovie.videoId || (heroMovie as any).movieFileUrl) && (
                <Button asChild size="lg">
                  <Link href={`/watch/movie?id=${heroMovie.id}`}>
                    <PlayCircle className="mr-2 h-6 w-6" /> Watch Movie
                  </Link>
                </Button>
              )}
              {heroMovie.trailerId && (
                <Button asChild size="lg" variant="secondary">
                  <Link href={`/watch/trailer?v=${heroMovie.trailerId}`}>
                    <Film className="mr-2 h-6 w-6" /> Watch Trailer
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </section>

      {continueWatching.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <ListVideo className="mr-2 h-6 w-6" /> Continue Watching
            </h2>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will clear your entire "Continue Watching" history. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearContinueWatching} className="bg-destructive hover:bg-destructive/90">Clear History</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {continueWatching.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {trendingMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <Zap className="mr-2 h-6 w-6" /> Trending Now
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {shows.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <Tv className="mr-2 h-6 w-6" /> TV Shows
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {shows.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {sciFiMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <Rocket className="mr-2 h-6 w-6" /> Sci-Fi
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {sciFiMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {worstMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <ThumbsDown className="mr-2 h-6 w-6" /> Worst Movie of the Year
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {worstMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {holidayMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <Gift className="mr-2 h-6 w-6" /> Holiday Movies
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {holidayMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
