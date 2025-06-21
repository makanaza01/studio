import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '@/types';
import { Star, Tv, Clapperboard, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAdmin } from '@/components/admin/AdminProvider';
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
} from "@/components/ui/alert-dialog";
import { useRouter } from 'next/navigation';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isGoldenAdmin, setMovieToEdit, deleteMovie } = useAdmin();
  const { toast } = useToast();
  const router = useRouter();

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    deleteMovie(movie.id);
    toast({
      title: "Movie Deleted",
      description: `"${movie.title}" has been removed from the library.`,
    });
  };
  
  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMovieToEdit(movie);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Prevent default navigation only if in admin mode to allow quick editing.
    // Normal users will navigate directly.
    if (isGoldenAdmin) {
      e.preventDefault();
      router.push(`/movie/${movie.id}`);
    }
  };

  return (
    <div className="relative group/card">
      <Link 
        href={`/movie/${movie.id}`} 
        onClick={handleCardClick}
        className="group/link block rounded-lg overflow-hidden shadow-lg bg-card hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1"
        aria-label={`View details for ${movie.title}`}
      >
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={movie.thumbnailUrl}
            alt={movie.title || 'Movie poster'}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
            className="object-cover transition-transform duration-300 group-hover/link:scale-105"
            data-ai-hint="movie poster"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300"></div>
          <Badge 
            variant={movie.rating >= 6.8 ? "default" : "secondary"} 
            className="absolute top-2 right-2 bg-accent text-accent-foreground"
          >
            <Star className="w-3 h-3 mr-1 fill-current" />
            <span>{movie.rating > 0 ? movie.rating.toFixed(1) : 'N/A'}</span>
          </Badge>
           <Badge variant="secondary" className="absolute top-2 left-2">
            {movie.type === 'Movie' ? <Clapperboard className="w-3 h-3 mr-1" /> : <Tv className="w-3 h-3 mr-1" />}
            {movie.type}
          </Badge>
        </div>
        <div className="p-3 md:p-4">
          <h3 className="text-md md:text-lg font-headline font-semibold truncate text-foreground group-hover/link:text-primary transition-colors">
            {movie.title}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 h-10 overflow-hidden text-ellipsis">
            {movie.description}
          </p>
          <div className="flex items-center justify-between mt-2">
             <span className="text-xs text-muted-foreground">{movie.year}</span>
             {movie.duration && <span className="text-xs text-muted-foreground">{movie.duration}</span>}
          </div>
        </div>
      </Link>
      {isGoldenAdmin && (
        <div className="absolute top-0 right-0 p-2 z-10 opacity-0 group-hover/card:opacity-100 transition-opacity flex gap-2">
          <Button onClick={handleEdit} size="icon" variant="default" className="w-8 h-8">
            <Pencil className="w-4 h-4" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} size="icon" variant="destructive" className="w-8 h-8">
                <Trash2 className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete "{movie.title}". This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
    </div>
  );
}
