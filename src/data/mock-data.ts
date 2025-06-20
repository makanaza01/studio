import type { Movie } from '@/types';

// Categories are removed from navigation but can still be used for data filtering if needed later.
export const CATEGORIES: string[] = [];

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
    id: 'jeff-the-killer',
    title: 'Jeff the Killer',
    description: 'A tormented soul, a horrifying transformation. Witness the chilling origin of a legend.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1221280897446318222/1368224555302260838/IMG_20250503_102314.jpg?ex=6856b9ea&is=6855686a&hm=f2db0bae31f109f8ca72cd7b5becc868dccea4435465eb8d6acd78ed1df7e503&=&format=webp&width=262&height=394',
    rating: 8.9,
    category: ['Horror'],
    year: 2024,
    duration: 'N/A',
    type: 'Movie',
    isFeatured: true,
    videoId: 'TLIdWuk_qec',
    trailerId: 'cqogF_7vtnk',
  },
  {
    id: 'inside-out',
    title: 'Inside Out',
    description: 'After a young girl is uprooted from her Midwest life and moves to San Francisco, her emotions - Joy, Fear, Anger, Disgust and Sadness - conflict on how to best navigate a new city, house, and school.',
    thumbnailUrl: 'https://img.youtube.com/vi/h5RzNy5QxKg/maxresdefault.jpg',
    rating: 8.1,
    category: ['Animation', 'Comedy', 'Family'],
    year: 2025,
    duration: '18m',
    type: 'Movie',
    isFeatured: true,
    videoId: 'h5RzNy5QxKg',
    trailerId: 'GrWkbS_nNuU',
  },
  {
    id: 'evil-dead',
    title: 'Evil Dead',
    description: 'Five friends head to a remote cabin, where the discovery of a Book of the Dead leads them to unwittingly summon up demons living in the nearby woods.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1221280897446318222/1355844846631522355/IMG_20250330_094004-1.jpg?ex=68568369&is=685531e9&hm=79943dd6010d401451ec0d3283d6c8dc91a06c47d4b7ec754d3404b188d06aa9&=&format=webp&width=1215&height=621',
    rating: 7.5,
    category: ['Horror'],
    year: 2013,
    duration: '1h 31m',
    type: 'Movie',
    isFeatured: true,
    videoId: 'Bef29pd3Flw',
    trailerId: 'NYp9wlAXBI0',
  },
  {
    id: '1',
    title: 'Inception Point',
    description: 'A mind-bending thriller about thieves who steal information by entering people\'s dreams.',
    thumbnailUrl: 'https://placehold.co/400x600.png',
    rating: 9.2,
    category: ['Sci-Fi', 'Action', 'New'],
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
    category: ['Fantasy'],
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
    category: ['Horror'],
    year: 2024,
    type: 'Movie',
    isFeatured: false,
  },
];
