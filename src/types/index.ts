export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  rating: number; // e.g., 8.5
  category: string[]; // Can belong to multiple categories
  year: number;
  duration?: string; // e.g., "2h 15m"
  type: 'Movie' | 'Show'; // To distinguish between movies and TV shows
  isFeatured?: boolean;
}
