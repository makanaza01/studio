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
import { MOVIES } from '@/data/mock-data'; // Import the MOVIES array
// import { useRouter } from 'next/navigation'; // Uncomment if you want to use router.push

interface MysteryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const ADMIN_CODE = "010101";

export function MysteryModal({ isOpen, onOpenChange }: MysteryModalProps) {
  const [code, setCode] = useState('');
  const [accessGranted, setAccessGranted] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();
  // const router = useRouter(); // Uncomment if you want to use router.push


  const handleCodeSubmit = () => {
    if (code === ADMIN_CODE) {
      setAccessGranted(true);
      setError('');
      toast({ title: "Access Granted", description: "Welcome, Administrator!" });
    } else {
      setError('Invalid code. Access denied.');
      toast({ title: "Access Denied", description: "Invalid code entered.", variant: "destructive" });
    }
  };

  const handleAdminFormSubmit = (data: Movie) => {
    console.log("Admin form submitted with movie data:", data);
    
    // Prepend to the MOVIES array.
    // This mutates the array imported from mock-data.ts.
    // Changes will be visible on client-side navigations if components re-evaluate or state updates trigger re-renders.
    MOVIES.unshift(data); 

    toast({
      title: "Content Added (Locally)",
      description: `${data.title} has been added to the movie list for this session. You might need to navigate to see changes.`,
    });
    
    // Potentially close modal or reset form after submission
    // onOpenChange(false); // This will be handled by handleClose or explicit call after submission
    // Reset modal state and close
    handleCloseAndReset();
    // router.push('/'); // Example: navigate to home to potentially see the new movie
  };

  const handleCloseAndReset = () => {
    onOpenChange(false);
    // Delay resetting internal state to allow dialog close animation
    setTimeout(() => {
      setCode('');
      setAccessGranted(false);
      setError('');
    }, 300);
  };


  return (
    <Dialog open={isOpen} onOpenChange={handleCloseAndReset}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] lg:max-w-[800px] max-h-[90vh]">
        {!accessGranted ? (
          <>
            <DialogHeader>
              <DialogTitle>Unlock Admin Panel</DialogTitle>
              <DialogDescription>
                Enter the secret code to access the content management panel.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input
                id="admin-code"
                type="password"
                placeholder="Enter code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={error ? "border-destructive" : ""}
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <DialogFooter>
              <Button type="button" onClick={handleCodeSubmit}>Unlock</Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Admin Panel - Add New Content</DialogTitle>
              <DialogDescription>
                Fill in the details below to add a new movie or show to Roflix.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[calc(90vh-150px)] p-1 pr-3">
              <AdminForm onFormSubmit={handleAdminFormSubmit} />
            </ScrollArea>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
