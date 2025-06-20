'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Download, MonitorSmartphone, AlertTriangle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { MOVIES } from '@/data/mock-data';
import type { Movie, Episode } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

function WatchMovieContent() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const videoId = searchParams.get('v') || '_kDrZlN2tLo';

  let movie: Movie | undefined;
  let episode: Episode | undefined;

  // Find the movie or the episode matching the videoId
  for (const m of MOVIES) {
    if (m.videoId === videoId) {
      movie = m;
      break;
    }
    if (m.type === 'Show' && m.episodes) {
      const ep = m.episodes.find(e => e.videoId === videoId);
      if (ep) {
        movie = m;
        episode = ep;
        break;
      }
    }
  }

  const handleDownload = () => {
    if (movie && movie.movieFileUrl) {
      // Create a dummy text file to simulate the download
      const dummyContent = `This is a placeholder for the movie "${movie.title}". In a real app, this would be the video file.`;
      const blob = new Blob([dummyContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      
      // Use the intended filename, but replace the extension with .txt to show it's a placeholder
      const baseName = movie.movieFileName || `${movie.title.replace(/\s+/g, '_')}.mp4`;
      link.download = baseName.replace(/\.(mp4|mkv|mov|webm)$/i, '.txt');

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the object URL
      URL.revokeObjectURL(url);
      
      toast({
        title: "Download Started (Simulated)",
        description: `A placeholder file for "${movie.title}" is downloading.`,
      });
    } else {
      toast({
        title: "Download Not Available",
        description: "We're sorry, this title is not available for download.",
        variant: "destructive"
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

  // A movie can be downloaded, but a single episode of a show cannot (based on current data model)
  const isDownloadable = movie.type === 'Movie' && !!movie.movieFileUrl;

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
          
          <Button onClick={handleDownload} variant="default" size="lg" disabled={!isDownloadable}>
            <Download className="mr-2 h-5 w-5" />
            Download Movie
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
