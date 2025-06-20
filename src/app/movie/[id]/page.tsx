import { MOVIES, slugify } from '@/data/mock-data'; 
import type { Movie } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, CalendarDays, Clock, Tv, Clapperboard, Tag, ChevronLeft, PlayCircle, Film, AlertTriangle } from 'lucide-react';
import { MovieCard } from '@/components/MovieCard';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Metadata } from 'next';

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
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <AlertTriangle className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-3xl font-headline font-bold text-destructive">Movie Not Found</h1>
        <p className="text-muted-foreground mt-2">The movie you are looking for does not exist or may have been removed.</p>
        <Link href="/" className="mt-6">
          <Button variant="default">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const relatedMovies = MOVIES.filter(
    m => m.id !== movie.id && m.category.some(cat => movie.category.includes(cat))
  ).slice(0, 5);

  const handleWatchNow = () => {
    if (movie.movieFileUrl) {
      alert(`Simulating watch now for: ${movie.title}\nFile: ${movie.movieFileName}\nURL: ${movie.movieFileUrl}\n\nNote: Actual video playback is not implemented in this prototype.`);
      console.log("Watch Now clicked for:", movie.title, "| File:", movie.movieFileName, "| URL:", movie.movieFileUrl);
    } else {
      alert("Video file not available for this title yet.");
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-6">
        <Link href="/" legacyBehavior={false} asChild>
          <Button variant="outline">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-xl border-2 border-card">
            <Image
              src={movie.thumbnailUrl} 
              alt={movie.title || 'Movie poster'}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
              data-ai-hint="movie poster detail"
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary mb-2">{movie.title}</h1>
          <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-muted-foreground mb-4 text-sm">
            <span className="flex items-center">
              {movie.type === 'Movie' ? <Clapperboard className="w-4 h-4 mr-1.5 text-primary" /> : <Tv className="w-4 h-4 mr-1.5 text-primary" />}
              {movie.type}
            </span>
            <span className="flex items-center">
              <CalendarDays className="w-4 h-4 mr-1.5 text-primary" /> {movie.year}
            </span>
            {movie.duration && (
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1.5 text-primary" /> {movie.duration}
              </span>
            )}
            <span className="flex items-center text-accent">
              <Star className="w-4 h-4 mr-1.5 fill-accent" /> {movie.rating > 0 ? movie.rating.toFixed(1) : 'N/A'}
            </span>
          </div>
          <p className="text-base md:text-lg text-foreground/80 mb-6">{movie.description}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-headline font-semibold mb-2 flex items-center text-primary">
              <Tag className="w-5 h-5 mr-2" /> Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.category.map(cat => (
                <Link href={`/category/${slugify(cat)}`} key={cat} legacyBehavior={false}>
                  <Badge 
                    variant="secondary" 
                    className="cursor-pointer hover:bg-primary/20 hover:text-primary transition-colors"
                  >
                    {cat}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>

          {movie.movieFileName && movie.movieFileUrl ? (
            <Button size="lg" className="w-full sm:w-auto" onClick={handleWatchNow}>
              <PlayCircle className="w-6 h-6 mr-2" />
              Watch Now
            </Button>
          ) : (
             <Alert variant="default" className="mt-4 bg-card">
              <Film className="h-5 w-5 text-primary" />
              <AlertTitle className="font-headline">Coming Soon!</AlertTitle>
              <AlertDescription>
                The video for this title is not yet available. Check back later!
              </AlertDescription>
            </Alert>
          )}
          {movie.movieFileName && (
            <p className="text-xs text-muted-foreground mt-2">Filename (simulated): {movie.movieFileName}</p>
          )}

        </div>
      </div>

      {relatedMovies.length > 0 && (
        <div className="mt-12 md:mt-16">
          <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary mb-6 md:mb-8">Related Content</h2>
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

export async function generateMetadata({ params }: MovieDetailsPageProps): Promise<Metadata> {
  const movie = MOVIES.find(m => m.id === params.id);
  if (!movie) {
    return { title: 'Movie Not Found - Roflix' };
  }
  return {
    title: `${movie.title} - Roflix`,
    description: movie.description,
    openGraph: {
      title: `${movie.title} - Roflix`,
      description: movie.description,
      images: movie.thumbnailUrl ? [{ url: movie.thumbnailUrl, width: 400, height: 600, alt: movie.title }] : [],
    },
  };
}
