
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MovieCard } from '@/components/MovieCard';
import { Button } from '@/components/ui/button';
import { MOVIES, CATEGORIES, slugify } from '@/data/mock-data';
import { ArrowRight, Film } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const featuredMovies = MOVIES.filter(movie => movie.isFeatured).slice(0, 5); 
  const newReleases = MOVIES.filter(movie => movie.category.includes('New')).slice(0, 10);
  // Update Top Rated definition
  const topRated = MOVIES.filter(movie => movie.rating >= 6.8)
                         .sort((a, b) => b.rating - a.rating)
                         .slice(0, 10);

  const [heroImageUrl, setHeroImageUrl] = useState('https://placehold.co/1920x1080.png');

  useEffect(() => {
    const handleHeroImageUpdate = () => {
      const storedHeroImage = localStorage.getItem('roflixHeroImageUrl');
      if (storedHeroImage) {
        setHeroImageUrl(storedHeroImage);
      }
    };

    // Initial load
    handleHeroImageUpdate();

    // Listen for the custom event triggered by MysteryModal
    window.addEventListener('roflixHeroImageChanged', handleHeroImageUpdate);

    return () => {
      window.removeEventListener('roflixHeroImageChanged', handleHeroImageUpdate);
    };
  }, []);


  return (
    <div className="space-y-12 md:space-y-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] w-full flex items-center justify-center text-center">
        <Image
          src={heroImageUrl} 
          alt="Roflix Hero Banner"
          fill
          priority
          className="object-cover opacity-40"
          data-ai-hint="epic movie scene"
        />
        <div className="relative z-10 p-4 md:p-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground drop-shadow-lg">
            Welcome to Roflix
          </h1>
          <p className="mt-4 text-lg md:text-xl lg:text-2xl text-primary-foreground/90 max-w-2xl mx-auto drop-shadow-md">
            Discover thousands of movies and TV shows. Your next favorite binge awaits.
          </p>
          <div className="mt-8">
            <Link href={`/category/${slugify(CATEGORIES.find(c => c === "Action") || CATEGORIES[0])}`}>
              <Button size="lg" variant="default" className="text-lg px-8 py-6">
                Browse {CATEGORIES.find(c => c === "Action") || CATEGORIES[0]} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Movies Section */}
      {featuredMovies.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Featured Content</h2>
            {/* Assuming "Top Rated" slug is 'top-rated' or similar. Link to it if it exists. */}
            {CATEGORIES.includes("Top Rated") && (
                <Link href={`/category/${slugify("Top Rated")}`}>
                <Button variant="link" className="text-primary hover:text-primary/80">
                    View All <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
                </Link>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {/* New Releases Section */}
      {newReleases.length > 0 && (
         <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">New Releases</h2>
             <Link href={`/category/${slugify("New")}`}>
              <Button variant="link" className="text-primary hover:text-primary/80">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {newReleases.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {/* Top Rated Section */}
      {topRated.length > 0 && (
         <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Top Rated</h2>
            <Link href={`/category/${slugify("Top Rated")}`}>
              <Button variant="link" className="text-primary hover:text-primary/80">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {topRated.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {/* Browse by Category Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6 md:mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <Link key={category} href={`/category/${slugify(category)}`}>
              <Button variant="outline" className="w-full h-16 text-base justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                <Film className="mr-3 h-5 w-5"/>
                {category}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
