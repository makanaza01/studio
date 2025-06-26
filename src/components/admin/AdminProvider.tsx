
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Movie } from '@/types';
import { INITIAL_MOVIES } from '@/data/mock-data';

const GOLDEN_ADMIN_CODE = "010102";
const MOVIES_STORAGE_KEY = 'roflixMovies';

type AdminMode = 'none' | 'golden';

interface AdminContextType {
  adminMode: AdminMode;
  login: (code: string) => boolean;
  logout: () => void;
  isGoldenAdmin: boolean;
  movieToEdit: Movie | null;
  setMovieToEdit: (movie: Movie | null) => void;
  movies: Movie[];
  addMovie: (movie: Movie) => void;
  updateMovie: (id: string, updates: Partial<Movie>) => void;
  deleteMovie: (id: string) => void;
  toggleLike: (movieId: string, isLiked: boolean) => void;
}

const AdminContext = createContext<AdminContextType | null>(null);

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

// Helper to handle functions in localStorage serialization
const replacer = (key: string, value: any) => {
  if (typeof value === 'function') {
    return value.toString();
  }
  return value;
};

const reviver = (key: string, value: any) => {
  if (typeof value === 'string' && value.includes('function')) {
    try {
      return new Function(`return ${value}`)();
    } catch (e) {
      return value;
    }
  }
  // We can't revive File objects from JSON, so we'll ignore them.
  // The app's logic for creating blob URLs handles this.
  if (key === 'movieFile') return undefined;
  return value;
};


export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminMode, setAdminMode] = useState<AdminMode>('none');
  const [movieToEdit, setMovieToEdit] = useState<Movie | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Sync with localStorage on initial client-side load
    const storedMode = localStorage.getItem('roflixAdminMode') as AdminMode | null;
    if (storedMode === 'golden') {
      setAdminMode('golden');
    }

    try {
      const storedMoviesJSON = localStorage.getItem(MOVIES_STORAGE_KEY);
      let finalMovies: Movie[];

      if (storedMoviesJSON) {
        const storedMovies: Movie[] = JSON.parse(storedMoviesJSON, reviver);
        const initialMovieIds = new Set(INITIAL_MOVIES.map(m => m.id));
        
        // Filter out any stored movies that are part of the initial seed data.
        // This ensures the initial data is always the source of truth for those movies.
        const userAddedMovies = storedMovies.filter(
          storedMovie => !initialMovieIds.has(storedMovie.id)
        );

        // The final list is the canonical initial list plus any movies the user added themselves.
        // This ensures developer updates to seed movies are always reflected.
        finalMovies = [...INITIAL_MOVIES, ...userAddedMovies];

      } else {
        // If localStorage is empty, just use the initial list
        finalMovies = INITIAL_MOVIES;
      }
      
      setMovies(finalMovies);

    } catch (error) {
      console.error("Failed to load or sync movies from localStorage:", error);
      // Fallback to initial movies if storage is corrupted
      setMovies(INITIAL_MOVIES);
    }
    setIsInitialized(true);
  }, []);
  
  useEffect(() => {
    // Apply theme class to HTML element whenever adminMode changes
    if (adminMode === 'golden') {
      document.documentElement.classList.add('golden-admin');
    } else {
      document.documentElement.classList.remove('golden-admin');
    }
  }, [adminMode]);

  useEffect(() => {
    // Persist movie changes to localStorage whenever the `movies` state updates
    // This effect runs only after the initial hydration to avoid overwriting stored data.
    if (isInitialized) {
      try {
        localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(movies, replacer));
        window.dispatchEvent(new Event('roflixMoviesChanged'));
      } catch (error) {
        console.error("Failed to save movies to localStorage:", error);
      }
    }
  }, [movies, isInitialized]);


  const login = useCallback((code: string): boolean => {
    if (code === GOLDEN_ADMIN_CODE) {
      localStorage.setItem('roflixAdminMode', 'golden');
      setAdminMode('golden');
      return true; // Success
    }
    return false; // Failure
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('roflixAdminMode');
    setAdminMode('none');
    setMovieToEdit(null); // Also clear any movie being edited
  }, []);

  const addMovie = useCallback((movie: Movie) => {
    const newMovie = { ...movie, likes: movie.likes || 0 };
    setMovies(currentMovies => [newMovie, ...currentMovies]);
  }, []);
  

  const updateMovie = useCallback((id: string, updates: Partial<Movie>) => {
    setMovies(currentMovies => 
      currentMovies.map(m => m.id === id ? { ...m, ...updates } : m)
    );
  }, []);

  const deleteMovie = useCallback((id: string) => {
    setMovies(currentMovies => currentMovies.filter(m => m.id !== id));
  }, []);

  const toggleLike = useCallback((movieId: string, isLiked: boolean) => {
    setMovies(currentMovies =>
      currentMovies.map(m => {
        if (m.id === movieId) {
          const currentLikes = m.likes || 0;
          // if isLiked is true, it means we are adding a like
          const newLikes = isLiked ? currentLikes + 1 : Math.max(0, currentLikes - 1);
          return { ...m, likes: newLikes };
        }
        return m;
      })
    );
  }, []);
  
  const value = {
    adminMode,
    login,
    logout,
    isGoldenAdmin: adminMode === 'golden',
    movieToEdit,
    setMovieToEdit,
    movies,
    addMovie,
    updateMovie,
    deleteMovie,
    toggleLike,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}
