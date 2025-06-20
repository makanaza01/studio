import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlayCircle, Film, ChevronLeft, User } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jeff the Killer - Roflix',
  description: 'A tormented soul, a horrifying transformation. Witness the chilling origin of a legend.',
};

export default function JeffTheKillerPage() {
  const movieData = {
    title: 'Jeff the Killer',
    description: 'A tormented soul, a horrifying transformation. Witness the chilling origin of a legend.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1221280897446318222/1368224555302260838/IMG_20250503_102314.jpg?ex=6856b9ea&is=6855686a&hm=f2db0bae31f109f8ca72cd7b5becc868dccea4435465eb8d6acd78ed1df7e503&=&format=webp&width=262&height=394',
    movieVideoId: 'TLIdWuk_qec',
    trailerVideoId: 'cqogF_7vtnk',
    creator: 'Roblox movie maker',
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

      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3 mb-6 md:mb-0">
          <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-xl border-2 border-card">
            <Image
              src={movieData.thumbnailUrl}
              alt={movieData.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
              data-ai-hint="horror movie poster"
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary mb-2">
            {movieData.title}
          </h1>
           <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-muted-foreground mb-4 text-sm">
            <span className="flex items-center">
              <User className="w-4 h-4 mr-1.5 text-primary" /> {movieData.creator}
            </span>
          </div>
          <p className="text-base md:text-lg text-foreground/80 mb-6">
            {movieData.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={`/watch/movie?v=${movieData.movieVideoId}`}>
                <PlayCircle className="mr-2 h-6 w-6" /> Watch Movie
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link href={`/watch/trailer?v=${movieData.trailerVideoId}`}>
                <Film className="mr-2 h-6 w-6" /> Watch Trailer
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
