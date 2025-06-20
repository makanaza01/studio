'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

// Metadata cannot be exported from a client component.
// In a real app, you might fetch this in a parent server component.

function WatchTrailerContent() {
  const searchParams = useSearchParams();
  // Fallback to a default video if 'v' param is not present
  const videoId = searchParams.get('v') || '-sWc9Y__Mkc';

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
        Official Trailer
      </h1>

      <div className="aspect-video w-full">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full rounded-lg shadow-xl"
        ></iframe>
      </div>
    </div>
  );
}

export default function WatchTrailerPage() {
  return (
    <Suspense fallback={<div className="container mx-auto text-center py-10">Loading Trailer...</div>}>
      <WatchTrailerContent />
    </Suspense>
  );
}
