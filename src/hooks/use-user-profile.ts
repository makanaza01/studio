
'use client';

import { useState, useEffect, useCallback } from 'react';

const USER_PROFILE_KEY = 'roflixUserProfile';

export interface UserProfile {
  name: string;
  avatarDataUrl: string;
}

const defaultProfile: UserProfile = {
  name: 'Guest User',
  // Using a consistent guest avatar
  avatarDataUrl: 'https://i.pravatar.cc/150?u=roflix-guest',
};

// Helper function to safely get data from localStorage
function getProfileFromStorage(): UserProfile {
  if (typeof window === 'undefined') {
    return defaultProfile;
  }
  try {
    const data = localStorage.getItem(USER_PROFILE_KEY);
    return data ? JSON.parse(data) : defaultProfile;
  } catch (error) {
    console.error('Failed to parse user profile from localStorage', error);
    return defaultProfile;
  }
}

// Helper function to safely set data to localStorage
function setProfileInStorage(profile: UserProfile) {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event('roflixProfileChanged'));
  } catch (error) {
    console.error('Failed to save user profile to localStorage', error);
  }
}


export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  useEffect(() => {
    // Sync with localStorage on mount
    setProfile(getProfileFromStorage());

    const handleProfileChange = () => {
      setProfile(getProfileFromStorage());
    };
    
    // Listen for changes from other tabs or components
    window.addEventListener('roflixProfileChanged', handleProfileChange);

    return () => {
      window.removeEventListener('roflixProfileChanged', handleProfileChange);
    };
  }, []);

  const updateUserProfile = useCallback((newProfileData: Partial<UserProfile>) => {
    const currentProfile = getProfileFromStorage();
    const updatedProfile = { ...currentProfile, ...newProfileData };
    setProfileInStorage(updatedProfile);
  }, []);

  return { profile, updateUserProfile };
}
