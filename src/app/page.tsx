'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MovieCard } from '@/components/MovieCard';
import { Button } from '@/components/ui/button';
import { MOVIES, CATEGORIES, slugify } from '@/data/mock-data';
import { ArrowRight, Film, Star,Zap, PlayCircle } from 'lucide-react';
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
  
  // Filter and sort on the client side to reflect updates from AdminForm
  const featuredMovies = movies.filter(movie => movie.isFeatured).slice(0, 5); 
  const newReleases = movies.filter(movie => movie.category.includes('New')).sort((a,b) => b.year - a.year || movies.indexOf(a) - movies.indexOf(b) ).slice(0, 10);
  const topRated = movies.filter(movie => movie.rating >= 6.8)
                         .sort((a, b) => b.rating - a.rating)
                         .slice(0, 10);

  const firstCategorySlug = CATEGORIES.length > 0 ? slugify(CATEGORIES[0]) : 'new';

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
          <div className="flex flex-wrap gap-4">
            <a href="https://youtu.be/_kDrZlN2tLo?si=iM7paKVEX41UGOEn" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="default" className="text-lg px-8 py-6">
                <PlayCircle className="mr-2 h-6 w-6" /> Watch Movie
              </Button>
            </a>
            <a href="https://youtu.be/-sWc9Y__Mkc?si=C0hhryo8kfWytp12" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white/50 hover:bg-white/10 hover:text-white">
                 <Film className="mr-2 h-6 w-6" /> Watch Trailer
              </Button>
            </a>
          </div>
        </div>
      </section>

      {featuredMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary flex items-center">
              <Zap className="mr-2 h-6 w-6" /> Featured
            </h2>
            {/* Link to a general "all featured" or specific relevant category if applicable */}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {newReleases.length > 0 && (
         <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-foreground flex items-center">
                <Film className="mr-2 h-6 w-6"/> New Releases
            </h2>
             <Link href={`/category/${slugify("New")}`} className="text-sm text-primary hover:underline">
                View All <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {newReleases.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {topRated.length > 0 && (
         <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-foreground flex items-center">
                <Star className="mr-2 h-6 w-6 text-accent fill-accent" /> Top Rated
            </h2>
            <Link href={`/category/${slugify("Top Rated")}`} className="text-sm text-primary hover:underline">
                View All <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {topRated.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-headline font-semibold text-foreground mb-6 md:mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {CATEGORIES.map((category) => (
            <Link key={category} href={`/category/${slugify(category)}`}>
              <Button variant="outline" className="w-full h-16 text-base justify-start hover:bg-primary hover:text-primary-foreground transition-colors border-primary/50 hover:border-primary">
                <Film className="mr-3 h-5 w-5 text-primary group-hover:text-primary-foreground"/>
                {category}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
