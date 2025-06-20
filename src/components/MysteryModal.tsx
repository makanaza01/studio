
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
import { useRouter } from 'next/navigation';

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
  const router = useRouter();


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
    
    // Add to the beginning of the MOVIES array for more immediate visibility on relevant pages
    MOVIES.unshift(data); 

    toast({
      title: "Content Added (Locally)",
      description: `${data.title} has been added to the movie list for this session.`,
    });
    
    handleCloseAndReset();
    router.refresh(); // Refresh current route's data to reflect the new movie
  };

  const handleCloseAndReset = () => {
    onOpenChange(false);
    // Delay reset to allow dialog close animation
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
