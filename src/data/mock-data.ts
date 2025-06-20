import type { Movie } from '@/types';

export const CATEGORIES = [
  "New", "Action", "Fantasy", "Canceled", "Comedy", "Drama", 
  "Sci-Fi", "Horror", "Romance", "Top Rated", "Coming Soon"
];

export const slugify = (text: string): string => {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w-]+/g, '')     // Remove all non-word chars (keeps alphanumeric, underscore, hyphen)
    .replace(/--+/g, '-');       // Replace multiple hyphens with a single hyphen
};

// Changed from const to let to allow direct mutation for prototype purposes
export let MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Inception Point',
    description: 'A mind-bending thriller about thieves who steal information by entering people\'s dreams.',
    thumbnailUrl: 'https://placehold.co/400x600.png',
    rating: 9.2,
    category: ['Sci-Fi', 'Action', 'New'], // Top Rated is dynamic
    year: 2023,
    duration: '2h 28m',
    type: 'Movie',
    isFeatured: true,
    movieFileName: 'inception_point_final.mp4',
    movieFileUrl: 'simulated/path/inception_point_final.mp4',
  },
  {
    id: '2',
    title: 'The Last Kingdom Rises',
    description: 'A warrior fights to reclaim his homeland in a world of swords and sorcery.',
    thumbnailUrl: 'https://placehold.co/400x601.png',
    rating: 8.5,
    category: ['Fantasy', 'Action'],
    year: 2022,
    duration: '2h 10m',
    type: 'Movie',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Cyber City Blues',
    description: 'In a dystopian future, a detective uncovers a conspiracy that reaches the highest levels.',
    thumbnailUrl: 'https://placehold.co/400x602.png',
    rating: 7.8,
    category: ['Sci-Fi', 'Drama'],
    year: 2023,
    type: 'Show',
    isFeatured: true,
    movieFileName: 'cyber_city_s01e01.mkv',
    movieFileUrl: 'simulated/path/cyber_city_s01e01.mkv',
  },
  {
    id: '4',
    title: 'Laugh Riot',
    description: 'An ensemble cast in a series of hilarious unfortunate events.',
    thumbnailUrl: 'https://placehold.co/400x603.png',
    rating: 8.1,
    category: ['Comedy', 'New'],
    year: 2024,
    type: 'Movie',
  },
  {
    id: '5',
    title: 'Chronicles of Eldoria',
    description: 'Epic fantasy series following the journey of a young hero destined to save the realm.',
    thumbnailUrl: 'https://placehold.co/400x604.png',
    rating: 9.0,
    category: ['Fantasy'], // Top Rated is dynamic
    year: 2021,
    type: 'Show',
  },
  {
    id: '6',
    title: 'The Silent Witness',
    description: 'A gripping courtroom drama where nothing is as it seems.',
    thumbnailUrl: 'https://placehold.co/400x605.png',
    rating: 8.3,
    category: ['Drama'],
    year: 2022,
    type: 'Movie',
  },
  {
    id: '7',
    title: 'Galaxy Runners',
    description: 'A band of misfits explores the farthest reaches of space.',
    thumbnailUrl: 'https://placehold.co/400x606.png',
    rating: 7.5,
    category: ['Sci-Fi', 'Action'],
    year: 2023,
    type: 'Show',
  },
  {
    id: '8',
    title: 'Midnight Mansion',
    description: 'A group of friends spends a night in a haunted house with terrifying consequences.',
    thumbnailUrl: 'https://placehold.co/400x607.png',
    rating: 6.9,
    category: ['Horror'], // Top Rated is dynamic (rating >= 6.8)
    year: 2024,
    type: 'Movie',
    isFeatured: true,
  },
  {
    id: '9',
    title: 'Parisian Love Story',
    description: 'Two strangers find love in the most romantic city in the world.',
    thumbnailUrl: 'https://placehold.co/400x608.png',
    rating: 8.0,
    category: ['Romance'],
    year: 2023,
    type: 'Movie',
  },
  {
    id: '10',
    title: 'Project Chimera',
    description: 'A cancelled sci-fi show that gained a cult following.',
    thumbnailUrl: 'https://placehold.co/400x609.png',
    rating: 8.8,
    category: ['Canceled', 'Sci-Fi'], // Top Rated is dynamic
    year: 2019,
    type: 'Show',
  },
  {
    id: '11',
    title: 'Future Shock X',
    description: 'A mind-bending anthology series exploring near-future technologies.',
    thumbnailUrl: 'https://placehold.co/400x610.png',
    rating: 8.2,
    category: ['Sci-Fi', 'New'],
    year: 2024,
    type: 'Show',
    isFeatured: true,
  },
  {
    id: '12',
    title: 'The Crimson Peak',
    description: 'A gothic romance with a dark secret.',
    thumbnailUrl: 'https://placehold.co/400x611.png',
    rating: 7.2,
    category: ['Horror', 'Romance', 'Drama'], // Top Rated is dynamic
    year: 2021,
    type: 'Movie',
  },
  {
    id: '13',
    title: 'Void Watchers',
    description: 'An elite team defends Earth from interdimensional threats.',
    thumbnailUrl: 'https://placehold.co/400x612.png',
    rating: 8.9,
    category: ['Action', 'Sci-Fi'], // Top Rated is dynamic
    year: 2023,
    type: 'Show',
  },
  {
    id: '14',
    title: 'Comedy Central Presents: Stand Up Kings',
    description: 'A collection of the best stand-up comedy specials.',
    thumbnailUrl: 'https://placehold.co/400x613.png',
    rating: 8.4,
    category: ['Comedy'],
    year: 2022,
    type: 'Show',
  },
  {
    id: '15',
    title: 'Starlight Odyssey',
    description: 'A grand space opera coming soon to Roflix.',
    thumbnailUrl: 'https://placehold.co/400x614.png',
    rating: 0, // Not yet rated
    category: ['Coming Soon', 'Sci-Fi', 'Fantasy'],
    year: 2025,
    type: 'Movie',
  },
];
