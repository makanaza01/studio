'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, DownloadCloud, MonitorSmartphone, AlertTriangle, CheckCircle, Youtube } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { MOVIES } from '@/data/mock-data';
import type { Movie, Episode } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { addContinueWatchingId, isMovieDownloaded, addDownloadedMovieId, removeDownloadedMovieId } from '@/lib/user-data';

function WatchMovieContent() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const videoId = searchParams.get('v') || '_kDrZlN2tLo';
  
  const [isDownloaded, setIsDownloaded] = useState(false);

  let movie: Movie | undefined;
  let episode: Episode | undefined;
  let embeddingIsAllowed = true;

  // Find the movie or the episode matching the videoId
  for (const m of MOVIES) {
    if (m.videoId === videoId) {
      movie = m;
      embeddingIsAllowed = m.embeddingAllowed !== false;
      break;
    }
    if (m.type === 'Show' && m.episodes) {
      const ep = m.episodes.find(e => e.videoId === videoId);
      if (ep) {
        movie = m;
        episode = ep;
        embeddingIsAllowed = ep.embeddingAllowed !== false;
        break;
      }
    }
  }

  useEffect(() => {
    if (movie) {
      addContinueWatchingId(movie.id);
      setIsDownloaded(isMovieDownloaded(movie.id));
    }
  }, [movie]);


  const handleToggleDownload = () => {
    if (!movie) return;

    const currentTitle = movie ? (episode ? `${movie.title}: ${episode.title}` : movie.title) : "This title";

    if (isDownloaded) {
        removeDownloadedMovieId(movie.id);
        setIsDownloaded(false);
        toast({
            title: "Removed from Downloads",
            description: `"${currentTitle}" has been removed from your list.`,
        });
    } else {
        addDownloadedMovieId(movie.id);
        setIsDownloaded(true);
        toast({
            title: "Added to Downloads",
            description: `"${currentTitle}" is now available for offline viewing.`,
        });
    }
  };

  const handleQualityChange = (quality: string) => {
    toast({
        title: "Quality Changed",
        description: `Video quality set to ${quality}. (This is a simulation)`,
    });
  };

  const movieTitle = movie ? (episode ? `${movie.title}: ${episode.title}` : movie.title) : "Now Playing";
  const backLink = movie ? (movie.type === 'Show' ? `/movie/${movie.id}`: '/') : '/';
  const backLinkText = movie ? (movie.type === 'Show' ? 'Back to Episodes' : 'Back to Home') : 'Back to Home';

  // Handle cases where the videoId doesn't match any movie
  if (!videoId || !movie) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col items-center justify-center min-h-[60vh]">
        <Alert variant="destructive" className="max-w-md">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Video Not Found</AlertTitle>
            <AlertDescription>
            The video you're looking for doesn't exist or has been moved.
            </AlertDescription>
        </Alert>
         <Button asChild variant="outline" className="mt-6">
            <Link href="/">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
        </Button>
      </div>
    );
  }

  const isDownloadable = !!movie;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href={backLink}>
            <ChevronLeft className="mr-2 h-4 w-4" /> {backLinkText}
          </Link>
        </Button>
      </div>

      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
        {movieTitle}
      </h1>

      {embeddingIsAllowed ? (
        <div className="aspect-video w-full rounded-lg overflow-hidden shadow-xl mb-6">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      ) : (
        <Alert variant="default" className="bg-card mb-6 flex flex-col items-start gap-4">
            <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-primary mt-1" />
                <div>
                    <AlertTitle className="font-headline">Embedding Disabled by Creator</AlertTitle>
                    <AlertDescription>
                        The owner of this video doesn't allow it to be played on other websites. You can watch it directly on YouTube instead.
                    </AlertDescription>
                </div>
            </div>
            <Button asChild className="ml-8">
                <Link href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">
                    Watch on YouTube <Youtube className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </Alert>
      )}

      {/* Controls Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-3">
             <label htmlFor="quality-select" className="text-sm font-medium text-muted-foreground whitespace-nowrap">Video Quality:</label>
             <Select onValueChange={handleQualityChange} defaultValue="1080p">
                <SelectTrigger className="w-[180px]" id="quality-select">
                    <MonitorSmartphone className="mr-2 h-4 w-4 text-primary" />
                    <SelectValue placeholder="Select quality" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                    <SelectItem value="720p">720p (HD)</SelectItem>
                    <SelectItem value="480p">480p (Standard)</SelectItem>
                </SelectContent>
             </Select>
          </div>
          
          <Button onClick={handleToggleDownload} variant="default" size="lg" disabled={!isDownloadable}>
            {isDownloaded ? (
                <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Downloaded
                </>
            ) : (
                <>
                    <DownloadCloud className="mr-2 h-5 w-5" />
                    Download
                </>
            )}
          </Button>
      </div>

    </div>
  )
}

export default function WatchMoviePage() {
  return (
    <Suspense fallback={<div className="container mx-auto text-center py-10">Loading Player...</div>}>
      <WatchMovieContent />
    </Suspense>
  );
}
