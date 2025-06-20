'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Download, MonitorSmartphone } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function WatchMovieContent() {
  const searchParams = useSearchParams();
  // Fallback to a default video if 'v' param is not present
  const videoId = searchParams.get('v') || '_kDrZlN2tLo';

  const handleDownload = () => {
    alert("Simulating movie download...\n\nIn a real app, this would start the file download process.");
  };

  const handleQualityChange = (quality: string) => {
    alert(`Video quality changed to ${quality}.\n\nIn a real app, this would switch the video source if available.`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </div>

      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
        Now Playing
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
          
          <Button onClick={handleDownload} variant="default" size="lg">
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
