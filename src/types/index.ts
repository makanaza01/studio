
export interface Episode {
  title: string;
  videoId: string;
  embeddingAllowed?: boolean;
}

export interface Comment {
  id: string;
  movieId: string;
  author: string;
  text: string;
  timestamp: number;
  avatarUrl: string;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string; // Can be a URL or a data URI for uploaded thumbnails
  rating: number; // e.g., 8.5
  category: string[]; // Can belong to multiple categories
  year: number;
  duration?: string; // e.g., "2h 15m" or "1 Season"
  type: 'Movie' | 'Show'; // To distinguish between movies and TV shows
  isFeatured?: boolean;
  movieFile?: File; // The actual uploaded file object
  movieFileName?: string; // Name of the uploaded movie file
  videoId?: string; // YouTube video ID for the full movie
  trailerId?: string; // YouTube video ID for the trailer
  episodes?: Episode[];
  creator?: string;
  embeddingAllowed?: boolean;
  likes?: number;
}
