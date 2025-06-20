import { MOVIES } from '@/data/mock-data';
import type { Movie } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, CalendarDays, Clock, Tv, Clapperboard, Tag, ChevronLeft } from 'lucide-react';
import { MovieCard } from '@/components/MovieCard';

interface MovieDetailsPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return MOVIES.map((movie) => ({
    id: movie.id,
  }));
}

export default function MovieDetailsPage({ params }: MovieDetailsPageProps) {
  const movie = MOVIES.find(m => m.id === params.id);

  if (!movie) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold">Movie Not Found</h1>
        <Link href="/" className="mt-4 inline-block">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const relatedMovies = MOVIES.filter(
    m => m.id !== movie.id && m.category.some(cat => movie.category.includes(cat))
  ).slice(0, 5);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-6">
        <Link href="/" legacyBehavior>
          <Button variant="outline">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-xl">
            <Image
              src={movie.thumbnailUrl}
              alt={movie.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
              data-ai-hint="movie poster detail"
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">{movie.title}</h1>
          <div className="flex items-center space-x-4 text-muted-foreground mb-4">
            <span className="flex items-center">
              {movie.type === 'Movie' ? <Clapperboard className="w-4 h-4 mr-1" /> : <Tv className="w-4 h-4 mr-1" />}
              {movie.type}
            </span>
            <span className="flex items-center">
              <CalendarDays className="w-4 h-4 mr-1" /> {movie.year}
            </span>
            {movie.duration && (
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1" /> {movie.duration}
              </span>
            )}
            <span className="flex items-center text-amber-400">
              <Star className="w-4 h-4 mr-1 fill-amber-400" /> {movie.rating > 0 ? movie.rating.toFixed(1) : 'N/A'}
            </span>
          </div>
          <p className="text-lg text-foreground/80 mb-6">{movie.description}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <Tag className="w-5 h-5 mr-2 text-primary" /> Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.category.map(cat => (
                <Link href={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`} key={cat}>
                  <Badge variant="secondary" className="hover:bg-primary/20 transition-colors">{cat}</Badge>
                </Link>
              ))}
            </div>
          </div>

          <Button size="lg" className="w-full sm:w-auto">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-2">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
            Watch Now
          </Button>
        </div>
      </div>

      {relatedMovies.length > 0 && (
        <div className="mt-12 md:mt-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6 md:mb-8">Related Content</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {relatedMovies.map((relMovie) => (
              <MovieCard key={relMovie.id} movie={relMovie} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export async function generateMetadata({ params }: MovieDetailsPageProps) {
  const movie = MOVIES.find(m => m.id === params.id);
  if (!movie) {
    return { title: 'Movie Not Found - Roflix' };
  }
  return {
    title: `${movie.title} - Roflix`,
    description: movie.description,
  };
}
