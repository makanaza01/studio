
'use client';

// Helper to safely access localStorage
const safeLocalStorage = {
  getItem: (key: string) => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(key);
    }
    return null;
  },
  setItem: (key: string, value: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, value);
    }
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  },
};

const CONTINUE_WATCHING_KEY = 'roflixContinueWatching';
const DOWNLOADED_MOVIES_KEY = 'roflixDownloadedMovies';
const LIKED_MOVIES_KEY = 'roflixLikedMovies';

// --- Continue Watching ---

export function getContinueWatchingIds(): string[] {
  const data = safeLocalStorage.getItem(CONTINUE_WATCHING_KEY);
  return data ? JSON.parse(data) : [];
}

export function addContinueWatchingId(movieId: string): void {
  if (!movieId) return;
  let ids = getContinueWatchingIds();
  // Remove if it exists to move it to the front
  ids = ids.filter(id => id !== movieId);
  // Add to the front (most recently watched)
  ids.unshift(movieId);
  // Limit the list to a reasonable number, e.g., 10
  safeLocalStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(ids.slice(0, 10)));
  window.dispatchEvent(new Event('roflixContinueWatchingChanged'));
}

export function clearContinueWatching(): void {
  safeLocalStorage.removeItem(CONTINUE_WATCHING_KEY);
  window.dispatchEvent(new Event('roflixContinueWatchingChanged'));
}

// --- Downloads ---

export function getDownloadedMovieIds(): string[] {
  const data = safeLocalStorage.getItem(DOWNLOADED_MOVIES_KEY);
  return data ? JSON.parse(data) : [];
}

export function isMovieDownloaded(movieId: string): boolean {
  if (!movieId) return false;
  const ids = getDownloadedMovieIds();
  return ids.includes(movieId);
}

export function addDownloadedMovieId(movieId: string): void {
  if (isMovieDownloaded(movieId) || !movieId) return;
  const ids = getDownloadedMovieIds();
  ids.push(movieId);
  safeLocalStorage.setItem(DOWNLOADED_MOVIES_KEY, JSON.stringify(ids));
  // Dispatch a custom event that other components can listen to
  window.dispatchEvent(new Event('roflixDownloadsChanged'));
}

export function removeDownloadedMovieId(movieId: string): void {
  if (!movieId) return;
  let ids = getDownloadedMovieIds();
  ids = ids.filter(id => id !== movieId);
  safeLocalStorage.setItem(DOWNLOADED_MOVIES_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event('roflixDownloadsChanged'));
}


// --- Likes ---

export function getLikedMovieIds(): string[] {
  const data = safeLocalStorage.getItem(LIKED_MOVIES_KEY);
  return data ? JSON.parse(data) : [];
}

export function isMovieLiked(movieId: string): boolean {
  if (!movieId) return false;
  const ids = getLikedMovieIds();
  return ids.includes(movieId);
}

export function addLikedMovieId(movieId: string): void {
  if (isMovieLiked(movieId) || !movieId) return;
  const ids = getLikedMovieIds();
  ids.push(movieId);
  safeLocalStorage.setItem(LIKED_MOVIES_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event('roflixLikesChanged'));
}

export function removeLikedMovieId(movieId: string): void {
  if (!movieId) return;
  let ids = getLikedMovieIds();
  ids = ids.filter(id => id !== movieId);
  safeLocalStorage.setItem(LIKED_MOVIES_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event('roflixLikesChanged'));
}
