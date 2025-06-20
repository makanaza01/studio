'use client';

import Image from 'next/image';
import { MovieCard } from '@/components/MovieCard';
import { MOVIES } from '@/data/mock-data';
import { Zap, PlayCircle, Film } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>(MOVIES);
  const [heroImageUrl, setHeroImageUrl] = useState('https://media.discordapp.net/attachments/1221280897446318222/1368224555302260838/IMG_20250503_102314.jpg?ex=6856b9ea&is=6855686a&hm=f2db0bae31f109f8ca72cd7b5becc868dccea4435465eb8d6acd78ed1df7e503&=&format=webp&width=262&height=394');

  useEffect(() => {
    setMovies(MOVIES); // Ensure movies are loaded on client
    const handleHeroImageUpdate = () => {
      const storedHeroImage = localStorage.getItem('roflixHeroImageUrl');
      if (storedHeroImage) {
        setHeroImageUrl(storedHeroImage);
      } else {
        // Fallback to the Jeff the Killer image if nothing is in local storage
        setHeroImageUrl('https://media.discordapp.net/attachments/1221280897446318222/1368224555302260838/IMG_20250503_102314.jpg?ex=6856b9ea&is=6855686a&hm=f2db0bae31f109f8ca72cd7b5becc868dccea4435465eb8d6acd78ed1df7e503&=&format=webp&width=262&height=394');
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
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] w-full flex items-end justify-start text-left bg-gradient-to-t from-background via-black/20 to-transparent">
        <Image
          src={heroImageUrl} 
          alt="Jeff the Killer Poster"
          fill
          priority
          className="object-cover object-top opacity-30"
          data-ai-hint="horror movie hero"
        />
        <div className="relative z-10 p-4 md:p-8 lg:p-12 container mx-auto">
           <h1 className="text-4xl md:text-6xl font-headline font-bold text-white drop-shadow-lg max-w-2xl">
            Jeff the Killer
          </h1>
          <p className="mt-4 text-lg text-white/80 drop-shadow-md max-w-xl">
            A tormented soul, a horrifying transformation. Witness the chilling origin of a legend.
          </p>
           <div className="flex flex-wrap gap-4 mt-8">
            <Button asChild size="lg">
              <Link href="/watch/movie?v=TLIdWuk_qec">
                <PlayCircle className="mr-2 h-6 w-6" /> Watch Movie
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/watch/trailer?v=cqogF_7vtnk">
                <Film className="mr-2 h-6 w-6" /> Watch Trailer
              </Link>
            </Button>
          </div>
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
