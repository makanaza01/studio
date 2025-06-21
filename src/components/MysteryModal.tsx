'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AdminForm, type AdminFormValues } from '@/components/admin/AdminForm';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Movie } from '@/types'; 
import { MOVIES, updateMovieById } from '@/data/mock-data';
import { useAdmin } from '@/components/admin/AdminProvider';

interface MysteryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

// These codes are for functionalities not handled by the new AdminProvider
const ADD_CONTENT_CODE = "010101";
const HERO_IMAGE_CODE = "030201";

type UnlockStep = 'codeEntry' | 'addForm' | 'heroImageForm' | 'editForm';

export function MysteryModal({ isOpen, onOpenChange }: MysteryModalProps) {
  const { isGoldenAdmin, login, movieToEdit, setMovieToEdit } = useAdmin();
  const [code, setCode] = useState('');
  const [unlockStep, setUnlockStep] = useState<UnlockStep>('codeEntry');
  const [codeError, setCodeError] = useState('');
  const [newHeroImageUrl, setNewHeroImageUrl] = useState('');
  const { toast } = useToast();

  const isModalOpen = isOpen || !!movieToEdit;

  useEffect(() => {
    if (movieToEdit && isGoldenAdmin) {
      setUnlockStep('editForm');
    } else {
      setUnlockStep('codeEntry');
    }
  }, [movieToEdit, isGoldenAdmin]);
  
  const handleCloseAndReset = (open: boolean) => {
    if (!open) {
      onOpenChange(false);
      setMovieToEdit(null); // Clear movie being edited from global state
      setTimeout(() => {
        setCode('');
        setUnlockStep('codeEntry');
        setCodeError('');
        setNewHeroImageUrl('');
      }, 300);
    } else {
       onOpenChange(true);
    }
  };


  const handleCodeSubmit = () => {
    setCodeError(''); 
    
    // Try Golden Admin login first
    if (login(code)) { // login() returns true on success
      toast({ title: "Golden Admin Mode Activated", description: "Welcome, Overlord! The app is yours to command." });
      handleCloseAndReset(false);
      return;
    }

    // Handle older codes
    if (code === ADD_CONTENT_CODE) {
      setUnlockStep('addForm');
      toast({ title: "Access Granted", description: "Welcome, Administrator!" });
    } else if (code === HERO_IMAGE_CODE) {
      setUnlockStep('heroImageForm');
      toast({ title: "Hero Image Editor Unlocked", description: "You can now change the homepage hero image." });
    } else {
      setCodeError('Invalid code. Access denied.');
      toast({ title: "Access Denied", description: "Invalid code entered.", variant: "destructive" });
    }
  };

  const handleAddFormSubmit = (data: Movie) => {
    MOVIES.unshift(data); 
    toast({
      title: "Content Added (Locally)",
      description: `${data.title} has been added for this session.`,
    });
    window.dispatchEvent(new Event('roflixMoviesChanged'));
    handleCloseAndReset(false);
  };
  
  const handleEditFormSubmit = (data: AdminFormValues) => {
    if (!movieToEdit) return;

    // We can't update the file reference, but we can update everything else
    const updates: Partial<Movie> = {
        ...data,
        // The form gives us a string for thumbnailUrl, we keep it
        // The form doesn't handle video files on edit, so we don't touch them
        movieFile: movieToEdit.movieFile,
        movieFileUrl: movieToEdit.movieFileUrl,
        videoId: movieToEdit.videoId,
    };
    
    updateMovieById(movieToEdit.id, updates);

    toast({
        title: "Content Updated",
        description: `${data.title} has been successfully updated.`,
    });
    window.dispatchEvent(new Event('roflixMoviesChanged'));
    handleCloseAndReset(false);
  };

  const handleHeroImageSubmit = () => {
    if (newHeroImageUrl.trim()) {
      try {
        new URL(newHeroImageUrl.trim()); // Simple URL validation
        localStorage.setItem('roflixHeroImageUrl', newHeroImageUrl.trim());
        toast({
          title: "Hero Image Updated",
          description: "The homepage hero image will be updated.",
        });
        window.dispatchEvent(new Event('roflixHeroImageChanged'));
        handleCloseAndReset(false);
      } catch (e) {
         toast({
          title: "Invalid URL",
          description: "Please enter a valid image URL (e.g., https://example.com/image.png).",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Error",
        description: "Please enter an image URL.",
        variant: "destructive",
      });
    }
  };

  const renderContent = () => {
    switch (unlockStep) {
      case 'editForm':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline">Golden Admin - Edit Content</DialogTitle>
              <DialogDescription>
                You are editing "{movieToEdit?.title}". Changes will be saved immediately.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[calc(90vh-200px)] p-1 pr-3">
              <AdminForm onFormSubmit={handleEditFormSubmit} initialData={movieToEdit} />
            </ScrollArea>
            <DialogFooter className="mt-4 pt-4 border-t">
              <Button variant="outline" onClick={() => handleCloseAndReset(false)}>Close</Button>
            </DialogFooter>
          </>
        );
      case 'addForm':
        return (
           <>
            <DialogHeader>
              <DialogTitle className="font-headline">Admin Panel - Add New Content</DialogTitle>
              <DialogDescription>
                Fill in the details below to add a new movie or show.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[calc(90vh-200px)] p-1 pr-3">
              <AdminForm onFormSubmit={handleAddFormSubmit} />
            </ScrollArea>
             <DialogFooter className="mt-4 pt-4 border-t">
                <Button variant="outline" onClick={() => handleCloseAndReset(false)}>Close</Button>
            </DialogFooter>
          </>
        );
      case 'heroImageForm':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline">Change Homepage Hero Image</DialogTitle>
              <DialogDescription>
                Enter the URL for the new hero image. The change will be saved locally in your browser.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input
                id="hero-image-url"
                type="url"
                placeholder="https://example.com/new-hero-image.png"
                value={newHeroImageUrl}
                onChange={(e) => setNewHeroImageUrl(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => handleCloseAndReset(false)}>Cancel</Button>
              <Button type="button" onClick={handleHeroImageSubmit}>Save Image URL</Button>
            </DialogFooter>
          </>
        );
      case 'codeEntry':
      default:
        return (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline">Unlock Special Features</DialogTitle>
              <DialogDescription>
                Enter a secret code to access content management or other features.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input
                id="secret-code"
                type="password"
                placeholder="Enter code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={codeError ? "border-destructive" : ""}
                onKeyDown={(e) => e.key === 'Enter' && handleCodeSubmit()}
              />
              {codeError && <p className="text-sm text-destructive">{codeError}</p>}
            </div>
            <DialogFooter>
              <Button type="button" onClick={handleCodeSubmit}>Unlock</Button>
            </DialogFooter>
          </>
        );
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={handleCloseAndReset}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] lg:max-w-[800px] max-h-[90vh]">
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
