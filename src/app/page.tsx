'use client';

import Image from 'next/image';
import { MovieCard } from '@/components/MovieCard';
import { MOVIES } from '@/data/mock-data';
import { Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Movie } from '@/types';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>(MOVIES);
  const [heroImageUrl, setHeroImageUrl] = useState('https://placehold.co/1920x1080.png');

  useEffect(() => {
    setMovies(MOVIES); // Ensure movies are loaded on client
    const handleHeroImageUpdate = () => {
      const storedHeroImage = localStorage.getItem('roflixHeroImageUrl');
      if (storedHeroImage) {
        setHeroImageUrl(storedHeroImage);
      } else {
        // Fallback to a default if nothing is in local storage
        setHeroImageUrl('https://placehold.co/1920x1080.png');
      }
    };

    handleHeroImageUpdate();
    window.addEventListener('roflixHeroImageChanged', handleHeroImageUpdate);
    return () => {
      window.removeEventListener('roflixHeroImageChanged', handleHeroImageUpdate);
    };
  }, []);
  
  // Sort featured movies to ensure "Jeff the Killer" is always first
  const trendingMovies = movies
    .filter(movie => movie.isFeatured)
    .sort((a, b) => {
      if (a.id === 'jeff-the-killer') return -1;
      if (b.id === 'jeff-the-killer') return 1;
      return 0;
    });

  return (
    <div className="space-y-12 md:space-y-16 pb-12">
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] w-full flex items-end justify-start text-left bg-gradient-to-t from-background via-transparent to-transparent">
        <Image
          src={heroImageUrl} 
          alt="Roflix Hero Banner"
          fill
          priority
          className="object-cover opacity-30"
          data-ai-hint="epic movie scene"
        />
        <div className="relative z-10 p-4 md:p-8 lg:p-12 container mx-auto">
           <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg max-w-2xl">
            Stream Your Favorite Flicks
          </h1>
          <p className="mt-4 text-lg text-white/80 drop-shadow-md max-w-xl">
            Discover a universe of movies and shows, right at your fingertips.
          </p>
        </div>
      </section>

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

    </div>
  );
}
