'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, DownloadCloud, MonitorSmartphone, AlertTriangle, CheckCircle, Youtube, Film } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import type { Movie, Episode } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { addContinueWatchingId, isMovieDownloaded, addDownloadedMovieId, removeDownloadedMovieId } from '@/lib/user-data';
import { useAdmin } from '@/components/admin/AdminProvider';

function WatchMovieContent() {
  const { movies } = useAdmin();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const movieId = searchParams.get('id');
  const episodeIndexStr = searchParams.get('ep');

  const [isDownloaded, setIsDownloaded] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const movie = movies.find(m => m.id === movieId);
  let episode: Episode | undefined;

  if (movie && movie.type === 'Show' && movie.episodes && episodeIndexStr !== null) {
      const epIdx = parseInt(episodeIndexStr, 10);
      if (!isNaN(epIdx) && epIdx >= 0 && epIdx < movie.episodes.length) {
          episode = movie.episodes[epIdx];
      }
  }

  useEffect(() => {
    let objectUrl: string | undefined;

    if (movie) {
      addContinueWatchingId(movie.id);
      setIsDownloaded(isMovieDownloaded(movie.id));

      if (movie.type === 'Movie' && movie.movieFile) {
        try {
          objectUrl = URL.createObjectURL(movie.movieFile);
          setVideoUrl(objectUrl);
        } catch (error) {
          console.error("Error creating object URL, likely because the File object isn't available after serialization.", error);
          setVideoUrl(null);
        }
      }
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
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
  
  if (!movie) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col items-center justify-center min-h-[60vh]">
        <Alert variant="destructive" className="max-w-md">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Content Not Found</AlertTitle>
            <AlertDescription>
            The movie or show you're looking for doesn't exist or has been moved.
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

  const movieTitle = episode ? `${movie.title}: ${episode.title}` : movie.title;
  const backLink = movie.type === 'Show' ? `/movie/${movie.id}` : '/';
  const backLinkText = movie.type === 'Show' ? 'Back to Episodes' : 'Back to Home';
  const isDownloadable = !!movie;

  let videoSource: { type: 'youtube'; id: string; embeddingAllowed: boolean } | { type: 'file'; url: string } | null = null;
  
  if (episode) {
    if (episode.videoId) {
        videoSource = { type: 'youtube', id: episode.videoId, embeddingAllowed: episode.embeddingAllowed !== false };
    }
  } else if (movie) {
    if (videoUrl) {
        videoSource = { type: 'file', url: videoUrl };
    } else if (movie.videoId) {
      videoSource = { type: 'youtube', id: movie.videoId, embeddingAllowed: movie.embeddingAllowed !== false };
    }
  }

  const renderPlayer = () => {
    if (!videoSource) {
      return (
        <Alert variant="default" className="bg-card mb-6">
            <Film className="h-5 w-5 text-primary" />
            <AlertTitle className="font-headline">Video Not Available</AlertTitle>
            <AlertDescription>
              The video for this title is not yet available. Check back later!
            </AlertDescription>
        </Alert>
      );
    }

    if (videoSource.type === 'file') {
      return (
        <div className="aspect-video w-full rounded-lg overflow-hidden shadow-xl mb-6 bg-black">
          <video
            src={videoSource.url}
            controls
            autoPlay
            className="w-full h-full"
          ></video>
        </div>
      );
    }
    
    if (videoSource.type === 'youtube') {
      if (videoSource.embeddingAllowed) {
        return (
          <div className="aspect-video w-full rounded-lg overflow-hidden shadow-xl mb-6">
            <iframe
              src={`https://www.youtube.com/embed/${videoSource.id}?autoplay=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        );
      } else {
         return (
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
                   <Link href={`https://www.youtube.com/watch?v=${videoSource.id}`} target="_blank" rel="noopener noreferrer">
                       Watch on YouTube <Youtube className="ml-2 h-5 w-5" />
                   </Link>
               </Button>
           </Alert>
         );
      }
    }
    return null;
  };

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

      {renderPlayer()}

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
