
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Comment } from '@/types';

const COMMENTS_STORAGE_KEY_PREFIX = 'roflixComments_';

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

function addComment(movieId: string, text: string): Comment {
  const newComment: Comment = {
    id: Date.now().toString(),
    movieId,
    author: 'Guest User', // Simple author for now
    avatarUrl: `https://i.pravatar.cc/40?u=${Date.now()}`, // Random avatar for variety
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

  const postComment = useCallback((text: string) => {
    if (!text.trim()) return;
    addComment(movieId, text);
    fetchComments(); // Immediately update the state for the current component
  }, [movieId, fetchComments]);

  return { comments, postComment };
}
