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
import type { Movie } from '@/types'; // Import Movie type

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
    // In a real app, you'd add 'data' to your movie list, likely via API
    // For this prototype, we are logging to console in AdminForm and could
    // potentially update a client-side state if MOVIES were managed by React state.
    console.log("Admin form submitted with movie data:", data); 
    // Potentially close modal or reset form after submission
    // onOpenChange(false); // Optionally close modal
    // setAccessGranted(false); // Reset access
    // setCode('');
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state if modal is closed without successful submission or after form use
    setTimeout(() => {
      setCode('');
      setAccessGranted(false);
      setError('');
    }, 300); // Delay to allow dialog close animation
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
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
