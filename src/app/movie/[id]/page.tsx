
'use client';

import { slugify } from '@/data/mock-data';
import type { Movie, Episode } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, CalendarDays, Clock, Tv, Clapperboard, Tag, ChevronLeft, PlayCircle, Film, AlertTriangle, ListVideo, User, Loader2, ZapOff, Zap, Heart } from 'lucide-react';
import { MovieCard } from '@/components/MovieCard';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAdmin } from '@/components/admin/AdminProvider';
import { useToast } from '@/hooks/use-toast';
import { CommentsSection } from '@/components/CommentsSection';
import { isMovieLiked, addLikedMovieId, removeLikedMovieId } from '@/lib/user-data';
import { cn } from '@/lib/utils';


export default function MovieDetailsPage() {
  const params = useParams();
  const movieId = Array.isArray(params.id) ? params.id[0] : params.id;
  const { movies, isGoldenAdmin, setMovieToEdit, updateMovie, toggleLike } = useAdmin();
  const { toast } = useToast();

  const [movie, setMovie] = useState<Movie | null | undefined>(undefined);
  const [relatedMovies, setRelatedMovies] = useState<Movie[]>([]);
  const [isLiked, setIsLiked] = useState(false);

  // Effect to find the movie and set related content
  useEffect(() => {
    const findMovie = () => {
      if (!movieId) return;
      const foundMovie = movies.find(m => m.id === movieId);
      setMovie(foundMovie || null);

      if (foundMovie) {
        document.title = `${foundMovie.title} - Roflix`;
        const related = movies.filter(
          m => m.id !== foundMovie.id && Array.isArray(m.category) && Array.isArray(foundMovie.category) && m.category.some(cat => foundMovie.category.includes(cat))
        ).slice(0, 6);
        setRelatedMovies(related);
      } else {
        document.title = 'Movie Not Found - Roflix';
      }
    };

    findMovie();
  }, [movieId, movies]);

  // Effect to check liked status
  useEffect(() => {
    if (movieId) {
      setIsLiked(isMovieLiked(movieId));
    }
     const handleLikeChange = () => {
        if(movieId) setIsLiked(isMovieLiked(movieId));
    };
    window.addEventListener('roflixLikesChanged', handleLikeChange);
    return () => {
        window.removeEventListener('roflixLikesChanged', handleLikeChange);
    };
  }, [movieId]);

  const handleToggleTrending = () => {
    if (!movie) return;
    const newFeaturedState = !movie.isFeatured;
    updateMovie(movie.id, { isFeatured: newFeaturedState });
    toast({
      title: newFeaturedState ? "Added to Trending" : "Removed from Trending",
      description: `"${movie.title}" is ${newFeaturedState ? 'now' : 'no longer'} featured on the homepage.`,
    });
  };

  const handleToggleLike = () => {
    if (!movie) return;
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    if (newLikedState) {
      addLikedMovieId(movie.id);
    } else {
      removeLikedMovieId(movie.id);
    }
    toggleLike(movie.id, newLikedState);
  };


  if (movie === undefined) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <h1 className="text-2xl font-headline font-bold text-primary mt-4">Loading Movie...</h1>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <AlertTriangle className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-3xl font-headline font-bold text-destructive">Movie Not Found</h1>
        <p className="text-muted-foreground mt-2">The movie you are looking for does not exist or may have been removed.</p>
        <Button asChild variant="default" className="mt-6">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-6 flex justify-between items-center">
        <Button asChild variant="outline">
          <Link href="/">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
        {isGoldenAdmin && (
          <div className="flex gap-2">
            <Button onClick={handleToggleTrending} variant="secondary">
              {movie.isFeatured ? <ZapOff className="mr-2 h-4 w-4" /> : <Zap className="mr-2 h-4 w-4" />}
              {movie.isFeatured ? 'Remove from Trending' : 'Add to Trending'}
            </Button>
             <Button onClick={() => setMovieToEdit(movie)} variant="default">
              Edit Movie
            </Button>
          </div>
        )}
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
              data-ai-hint={movie.id === 'inside-out' ? "animated movie" : "movie poster detail"}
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
            {movie.creator && (
              <span className="flex items-center">
                <User className="w-4 h-4 mr-1.5 text-primary" /> {movie.creator}
              </span>
            )}
             <span className="flex items-center text-accent">
                <Heart className="w-4 h-4 mr-1.5" /> {(movie.likes || 0).toLocaleString()}
            </span>
          </div>
          <p className="text-base md:text-lg text-foreground/80 mb-6">{movie.description}</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-headline font-semibold mb-2 flex items-center text-primary">
              <Tag className="w-5 h-5 mr-2" /> Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.category && movie.category.map(cat => (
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

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            {movie.type === 'Movie' && (movie.videoId || movie.movieFile) && (
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={`/watch/movie?id=${movie.id}`}>
                  <PlayCircle className="mr-2 h-6 w-6" /> Watch Movie
                </Link>
              </Button>
            )}
            {movie.trailerId && (
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link href={`/watch/trailer?v=${movie.trailerId}`}>
                  <Film className="mr-2 h-6 w-6" /> Watch Trailer
                </Link>
              </Button>
            )}
             <Button onClick={handleToggleLike} size="lg" variant="outline" className="w-full sm:w-auto">
                <Heart className={cn("mr-2 h-6 w-6", isLiked && "fill-destructive text-destructive")} />
                {isLiked ? 'Liked' : 'Like'}
            </Button>
          </div>
          
          {!(movie.videoId || movie.trailerId || movie.movieFile || (movie.episodes && movie.episodes.length > 0)) && (
             <Alert variant="default" className="mt-4 bg-card">
              <Film className="h-5 w-5 text-primary" />
              <AlertTitle className="font-headline">Coming Soon!</AlertTitle>
              <AlertDescription>
                The video for this title is not yet available. Check back later!
              </AlertDescription>
            </Alert>
          )}

        </div>
      </div>

      {/* Episode List */}
      {movie.type === 'Show' && movie.episodes && movie.episodes.length > 0 && (
        <div className="mt-10">
            <h3 className="text-2xl md:text-3xl font-headline font-semibold text-primary mb-6 md:mb-8 flex items-center">
                <ListVideo className="w-7 h-7 mr-3" /> Episodes
            </h3>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 bg-card p-4 rounded-lg border border-border">
                {movie.episodes.map((episode: Episode, index: number) => (
                    <Link 
                        href={`/watch/movie?id=${movie.id}&ep=${index}`} 
                        key={index} 
                        className="flex items-center justify-between p-3 rounded-md bg-background hover:bg-secondary/20 transition-colors group"
                    >
                        <div className="flex items-center overflow-hidden">
                            <span className="text-primary font-bold w-10 text-lg text-center shrink-0">{index + 1}</span>
                            <p className="font-semibold text-foreground group-hover:text-primary ml-4 truncate">{episode.title}</p>
                        </div>
                        <PlayCircle className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-4" />
                    </Link>
                ))}
            </div>
        </div>
      )}

      {relatedMovies.length > 0 && (
        <div className="mt-12 md:mt-16">
          <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary mb-6 md:mb-8">Related Content</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {relatedMovies.map((relMovie) => (
              <MovieCard key={relMovie.id} movie={relMovie} />
            ))}
          </div>
        </div>
      )}
      
      <CommentsSection movieId={movie.id} />
    </div>
  );
}
