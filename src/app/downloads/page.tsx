'use client';

import { useState, useEffect } from 'react';
import { MovieCard } from '@/components/MovieCard';
import { getDownloadedMovieIds, removeDownloadedMovieId } from '@/lib/user-data';
import type { Movie } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DownloadCloud, Film, ChevronLeft, Trash2 } from 'lucide-react';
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
} from "@/components/ui/alert-dialog"
import { useAdmin } from '@/components/admin/AdminProvider';

export default function DownloadsPage() {
  const { movies } = useAdmin();
  const [downloadedMovies, setDownloadedMovies] = useState<Movie[]>([]);
  const { toast } = useToast();

  const fetchDownloads = () => {
    const downloadedIds = getDownloadedMovieIds();
    const downloaded = movies.filter(movie => downloadedIds.includes(movie.id));
    setDownloadedMovies(downloaded);
  };

  useEffect(() => {
    fetchDownloads();
    
    // Listen for changes to downloads from other parts of the app
    window.addEventListener('roflixDownloadsChanged', fetchDownloads);
    // Also re-fetch if the main movie list changes (e.g., a downloaded movie is deleted)
    window.addEventListener('roflixMoviesChanged', fetchDownloads);

    return () => {
      window.removeEventListener('roflixDownloadsChanged', fetchDownloads);
      window.removeEventListener('roflixMoviesChanged', fetchDownloads);
    };
  }, [movies]);

  const handleRemove = (movieId: string, movieTitle: string) => {
    removeDownloadedMovieId(movieId);
    fetchDownloads(); // Re-fetch to update the UI
    toast({
      title: "Removed from Downloads",
      description: `${movieTitle} has been removed.`,
    });
  };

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
          <DownloadCloud className="mr-3 h-8 w-8" />
          My Downloads
        </h1>
      </div>

      {downloadedMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {downloadedMovies.map((movie: Movie) => (
            <div key={movie.id} className="relative group/download">
              <MovieCard movie={movie} />
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="icon" className="absolute top-2 right-2 z-10 opacity-0 group-hover/download:opacity-100 transition-opacity">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will remove "{movie.title}" from your downloads. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleRemove(movie.id, movie.title)}>Remove</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 flex flex-col items-center">
          <Film className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">You haven't downloaded any movies or shows yet.</p>
          <p className="text-sm text-muted-foreground mt-2">Click the download button on a movie's page to watch it here later.</p>
           <Button asChild variant="default" className="mt-6">
            <Link href="/">Browse Movies</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
