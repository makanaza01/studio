'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Movie } from '@/types';

const GOLDEN_ADMIN_CODE = "010102";

type AdminMode = 'none' | 'golden';

interface AdminContextType {
  adminMode: AdminMode;
  login: (code: string) => boolean;
  logout: () => void;
  isGoldenAdmin: boolean;
  movieToEdit: Movie | null;
  setMovieToEdit: (movie: Movie | null) => void;
}

const AdminContext = createContext<AdminContextType | null>(null);

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminMode, setAdminMode] = useState<AdminMode>('none');
  const [movieToEdit, setMovieToEdit] = useState<Movie | null>(null);

  useEffect(() => {
    // Sync with localStorage on initial client-side load
    const storedMode = localStorage.getItem('roflixAdminMode') as AdminMode | null;
    if (storedMode === 'golden') {
      setAdminMode('golden');
    }
  }, []);
  
  useEffect(() => {
    // Apply theme class to HTML element whenever adminMode changes
    if (adminMode === 'golden') {
      document.documentElement.classList.add('golden-admin');
    } else {
      document.documentElement.classList.remove('golden-admin');
    }
  }, [adminMode]);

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
  
  const value = {
    adminMode,
    login,
    logout,
    isGoldenAdmin: adminMode === 'golden',
    movieToEdit,
    setMovieToEdit,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}
