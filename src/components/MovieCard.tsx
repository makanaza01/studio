import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '@/types';
import { Star, Tv, Clapperboard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`} className="group block rounded-lg overflow-hidden shadow-lg bg-card hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[2/3] w-full">
        <Image
          src={movie.thumbnailUrl}
          alt={movie.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint="movie poster"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <Badge variant="secondary" className="absolute top-2 right-2">
          {movie.type === 'Movie' ? <Clapperboard className="w-3 h-3 mr-1" /> : <Tv className="w-3 h-3 mr-1" />}
          {movie.type}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate text-foreground group-hover:text-primary transition-colors">
          {movie.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 h-10 overflow-hidden text-ellipsis">
          {movie.description}
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center text-sm text-amber-400">
            <Star className="w-4 h-4 mr-1 fill-amber-400" />
            <span>{movie.rating > 0 ? movie.rating.toFixed(1) : 'N/A'}</span>
          </div>
          <span className="text-xs text-muted-foreground">{movie.year}</span>
        </div>
      </div>
    </Link>
  );
}
