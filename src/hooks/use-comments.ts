
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Comment } from '@/types';
import { useToast } from './use-toast';
import type { UserProfile } from './use-user-profile';
// Removed: import { moderateText } from '@/ai/flows/moderate-text-flow';

const COMMENTS_STORAGE_KEY_PREFIX = 'roflixComments_';
const USER_PROFILE_KEY = 'roflixUserProfile';

const DEFAULT_AVATAR = 'https://i.pravatar.cc/40?u=guest';
const DEFAULT_NAME = 'Guest User';

function getComments(movieId: string): Comment[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const key = `${COMMENTS_STORAGE_KEY_PREFIX}${movieId}`;
  const data = localStorage.getItem(key);
  try {
    const parsedData = data ? JSON.parse(data) : [];
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error("Failed to parse comments from localStorage:", error);
    return [];
  }
}

function saveComment(movieId: string, text: string): Comment {
  let author = DEFAULT_NAME;
  let avatarUrl = DEFAULT_AVATAR;

  // Read profile directly from storage for the comment action
  if (typeof window !== 'undefined') {
      try {
          const profileData = localStorage.getItem(USER_PROFILE_KEY);
          if (profileData) {
              const profile: UserProfile = JSON.parse(profileData);
              author = profile.name || DEFAULT_NAME;
              avatarUrl = profile.avatarDataUrl || DEFAULT_AVATAR;
          }
      } catch (e) {
          console.error("Could not get user profile for comment", e);
      }
  }

  const newComment: Comment = {
    id: Date.now().toString(),
    movieId,
    author,
    avatarUrl,
    text,
    timestamp: Date.now(),
  };

  const comments = getComments(movieId);
  comments.unshift(newComment); // Add new comment to the top
  if (typeof window !== 'undefined') {
    localStorage.setItem(`${COMMENTS_STORAGE_KEY_PREFIX}${movieId}`, JSON.stringify(comments));
    // Dispatch event so other instances of the hook can update
    window.dispatchEvent(new CustomEvent('roflixCommentsChanged', { detail: { movieId } }));
  }
  
  return newComment;
}

export function useComments(movieId: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const { toast } = useToast();

  const fetchComments = useCallback(() => {
    setComments(getComments(movieId));
  }, [movieId]);

  useEffect(() => {
    fetchComments();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === `${COMMENTS_STORAGE_KEY_PREFIX}${movieId}`) {
        fetchComments();
      }
    };
    
    const handleCustomEvent = (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail.movieId === movieId) {
        fetchComments();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('roflixCommentsChanged', handleCustomEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('roflixCommentsChanged', handleCustomEvent);
    };
  }, [movieId, fetchComments]);

  const postComment = useCallback(async (text: string) => {
    if (!text.trim()) return;
    setIsPosting(true);

    // --- Simulated Moderation ---
    const inappropriateWords = ['badword', 'curse', 'offensive', 'stupid', 'idiot', 'hate', 'kill', 'die'];
    const isAppropriate = !inappropriateWords.some(word => text.toLowerCase().includes(word));
    // --- End Simulated Moderation ---

    // Using a short delay to simulate network latency for a better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!isAppropriate) {
      toast({
        title: "Comment Blocked",
        description: "Your comment contains inappropriate language and was not posted.",
        variant: 'destructive',
      });
    } else {
      saveComment(movieId, text);
      fetchComments();
      toast({
        title: "Comment Posted",
        description: "Your comment has been added successfully.",
      });
    }
    
    setIsPosting(false);
  }, [movieId, fetchComments, toast]);

  return { comments, postComment, isPosting };
}
