
import type { Movie, Episode } from '@/types';

// Categories are now populated to ensure all category pages can be generated.
export const CATEGORIES: string[] = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Drama', 'Family', 'High School', 
  'Holidays', 'Horror', 'Podcast', 'Sci-Fi', 'Thriller', 'Top Rated', 'Coming Soon'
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
    id: 'final-destination',
    title: 'Final Destination',
    description: 'You can\'t cheat death. Witness the chilling design of fate in this ultimate horror experience.',
    thumbnailUrl: 'https://img.youtube.com/vi/-sWc9Y__Mkc/maxresdefault.jpg',
    rating: 7.0,
    category: ['Horror', 'Thriller'],
    year: 2025,
    duration: '26m',
    type: 'Movie',
    isFeatured: false,
    videoId: '_kDrZlN2tLo',
    trailerId: '-sWc9Y__Mkc',
    creator: 'Roblox-horror-films'
  },
  {
    id: 'm3gan',
    title: 'M3GAN',
    description: 'A robotics engineer at a toy company builds a life-like doll that begins to take on a life of its own.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1363506576178151504/1385740975191883821/unnamed.webp?ex=68572b5a&is=6855d9da&hm=b31a98c302a9ff9a9b43435832ca6168e3cfc5ba0085d34a8f263dfb6a354c0b&=&format=webp&width=480&height=480',
    rating: 6.4,
    category: ['Sci-Fi', 'Horror', 'Thriller'],
    year: 2025,
    duration: '21m',
    type: 'Movie',
    isFeatured: false,
    videoId: 'ar8a8NNBVLs',
    trailerId: 'FG2YRbs2xcI',
    creator: "makanaza'sproduction",
  },
  {
    id: 'blue-beetle',
    title: 'Blue Beetle',
    description: 'An alien scarab chooses a teenager to be its symbiotic host, bestowing him with a suit of armor that\'s capable of extraordinary and unpredictable powers.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1363506576178151504/1385738903364964622/Untitled186_20250531120948.png?ex=6857296c&is=6855d7ec&hm=234880ae3dde8e681be503599d94282e17af6d558a07dc834df62fdafb1abcdd&=&format=webp&quality=lossless&width=430&height=568',
    rating: 6.0,
    category: ['Action', 'Adventure'],
    year: 2025,
    duration: '11m',
    type: 'Movie',
    isFeatured: true,
    videoId: 'IiFXkT6OcTg',
    trailerId: 'ZNNln7cJ5p4',
    creator: "makanaza'sproduction",
  },
  {
    id: 'roblox-secret-santa',
    title: 'A Roblox Original Holiday Movie: The Secret Santa',
    description: 'A festive Roblox adventure about the magic of giving. Can they solve the mystery of the secret santa in time for Christmas?',
    thumbnailUrl: 'https://img.youtube.com/vi/rTXqeCHakf4/maxresdefault.jpg',
    rating: 7.2,
    category: ['Family', 'Holidays', 'Animation'],
    year: 2023,
    duration: '30m',
    type: 'Movie',
    isFeatured: true,
    videoId: 'rTXqeCHakf4',
    creator: 'jenstine',
  },
  {
    id: 'frenemies',
    title: 'Frenemies',
    description: 'The complete saga of the Frenemies podcast, a cultural phenomenon starring Trisha Paytas and Ethan Klein.',
    thumbnailUrl: 'https://img.youtube.com/vi/_6BoMhSvW4w/sddefault.jpg',
    rating: 9.5,
    category: ['Podcast', 'Comedy', 'High School'],
    year: 2021,
    duration: '1 Season',
    type: 'Show',
    isFeatured: true,
    trailerId: '_6BoMhSvW4w',
    creator: 'jenstine',
    episodes: [
      { title: 'Episode 1', videoId: 'mf-6w_8llF4' },
      { title: 'Episode 2', videoId: 'm1IxRAZP6Ac' },
      { title: 'Episode 3', videoId: 'C6fthcQcATQ' },
      { title: 'Episode 4', videoId: 'Tl3CV8VmnJ8' },
      { title: 'Episode 5', videoId: 'Tl3CV8VmnJ8' },
      { title: 'Episode 6', videoId: 'fCCVFPCOD5E' },
      { title: 'Episode 7', videoId: '3riFvi5Ow3w' },
      { title: 'Episode 8', videoId: 'VUCfrF8MYhI' },
      { title: 'Episode 9', videoId: 'Ly3y57N3Kzc' },
      { title: 'Episode 10', videoId: 'nx0pwaZanH4' },
      { title: 'Episode 11', videoId: 'ZboPnx7I0Wk' },
    ],
  },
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
    movieFileUrl: 'placeholder.mp4',
    movieFileName: 'jeff_the_killer_2024.mp4',
    creator: 'Roblox movie maker',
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
    isFeatured: false,
    videoId: 'h5RzNy5QxKg',
    trailerId: 'GrWkbS_nNuU',
    creator: 'Slashhousproduction',
  },
  {
    id: 'evil-dead',
    title: 'Evil Dead',
    description: 'Five friends head to a remote cabin, where the discovery of a Book of the Dead leads them to unwittingly summon up demons living in the nearby woods.',
    thumbnailUrl: 'https://media.discordapp.net/attachments/1221280897446318222/1355844846631522355/IMG_20250330_094004-1.jpg?ex=68568369&is=685531e9&hm=79943dd6010d401451ec0d3283d6c8dc91a06c47d4b7ec754d3404b188d06aa9&=&format=webp&width=1215&height=621',
    rating: 7.5,
    category: ['Horror'],
    year: 2025,
    duration: '43m',
    type: 'Movie',
    isFeatured: true,
    videoId: 'Bef29pd3Flw',
    trailerId: 'NYp9wlAXBI0',
    creator: 'Roblox movie maker',
  },
  {
    id: 'fallen-kingdom',
    title: 'Fallen kingdom',
    description: 'A substance designed to help the brain repair itself gives advanced intelligence to a chimpanzee who leads an ape uprising.',
    thumbnailUrl: 'https://img.youtube.com/vi/WqeXQJ_sDqQ/maxresdefault.jpg',
    rating: 7.6,
    category: ['Sci-Fi', 'Action', 'Drama'],
    year: 2019,
    duration: '52m',
    type: 'Movie',
    isFeatured: false,
    videoId: 'WqeXQJ_sDqQ',
    trailerId: 'dBd0G4fDY10',
  }
];
