'use client';

import { useState } from 'react';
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
import { AdminForm } from '@/components/admin/AdminForm';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Movie } from '@/types'; 
import { MOVIES } from '@/data/mock-data';
import { useRouter } from 'next/navigation'; // Import useRouter

interface MysteryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const ADMIN_CODE = "010101";
const HERO_IMAGE_CODE = "030201";

type UnlockStep = 'codeEntry' | 'adminForm' | 'heroImageForm';

export function MysteryModal({ isOpen, onOpenChange }: MysteryModalProps) {
  const [code, setCode] = useState('');
  const [unlockStep, setUnlockStep] = useState<UnlockStep>('codeEntry');
  const [codeError, setCodeError] = useState('');
  const [newHeroImageUrl, setNewHeroImageUrl] = useState('');
  const { toast } = useToast();
  const router = useRouter(); // Initialize useRouter

  const handleCloseAndReset = () => {
    onOpenChange(false);
    setTimeout(() => {
      setCode('');
      setUnlockStep('codeEntry');
      setCodeError('');
      setNewHeroImageUrl('');
    }, 300); 
  };

  const handleCodeSubmit = () => {
    setCodeError(''); 
    if (code === ADMIN_CODE) {
      setUnlockStep('adminForm');
      toast({ title: "Access Granted", description: "Welcome, Administrator!" });
    } else if (code === HERO_IMAGE_CODE) {
      setUnlockStep('heroImageForm');
      toast({ title: "Hero Image Editor Unlocked", description: "You can now change the homepage hero image." });
    } else {
      setCodeError('Invalid code. Access denied.');
      toast({ title: "Access Denied", description: "Invalid code entered.", variant: "destructive" });
    }
  };

  const handleAdminFormSubmit = (data: Movie) => {
    MOVIES.unshift(data); 
    toast({
      title: "Content Added (Locally)",
      description: `${data.title} has been added for this session.`,
    });
    // Dispatch a custom event that other components can listen to
    window.dispatchEvent(new Event('roflixMoviesChanged'));
    router.refresh(); // Refresh the current route to reflect changes
    handleCloseAndReset();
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
        // Dispatch a custom event that the homepage can listen to
        window.dispatchEvent(new Event('roflixHeroImageChanged'));
        handleCloseAndReset();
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

  return (
    <Dialog open={isOpen} onOpenChange={handleCloseAndReset}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] lg:max-w-[800px] max-h-[90vh]">
        {unlockStep === 'codeEntry' && (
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
              />
              {codeError && <p className="text-sm text-destructive">{codeError}</p>}
            </div>
            <DialogFooter>
              <Button type="button" onClick={handleCodeSubmit}>Unlock</Button>
            </DialogFooter>
          </>
        )}

        {unlockStep === 'adminForm' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline">Admin Panel - Add New Content</DialogTitle>
              <DialogDescription>
                Fill in the details below to add a new movie or show.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[calc(90vh-200px)] p-1 pr-3">
              <AdminForm onFormSubmit={handleAdminFormSubmit} />
            </ScrollArea>
             <DialogFooter className="mt-4 pt-4 border-t">
                <Button variant="outline" onClick={handleCloseAndReset}>Close</Button>
            </DialogFooter>
          </>
        )}

        {unlockStep === 'heroImageForm' && (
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
              <Button type="button" variant="outline" onClick={handleCloseAndReset}>Cancel</Button>
              <Button type="button" onClick={handleHeroImageSubmit}>Save Image URL</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
