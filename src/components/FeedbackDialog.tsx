
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import { MessageSquarePlus } from 'lucide-react';

export function FeedbackDialog() {
  const [feedback, setFeedback] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (feedback.trim().length < 10) {
        toast({
            title: 'Feedback too short',
            description: 'Please provide a bit more detail in your feedback.',
            variant: 'destructive',
        });
        return;
    }
    
    // In a real app, you would send this feedback to a server.
    // For this demo, we'll just show a success message.
    console.log('Feedback submitted:', feedback);

    toast({
        title: 'Feedback Received!',
        description: 'Thank you for helping us improve Roflix.',
    });

    setFeedback('');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="link" className="text-muted-foreground hover:text-primary">
            Give Feedback / Report an Issue
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <MessageSquarePlus className="mr-2 h-5 w-5" />
            Submit Feedback
          </DialogTitle>
          <DialogDescription>
            Have a suggestion or found a bug? Let us know!
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-2">
            <Label htmlFor="feedback-textarea">Your feedback</Label>
            <Textarea 
                id="feedback-textarea"
                placeholder="I think it would be cool if..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={5}
            />
        </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
          <Button type="button" onClick={handleSubmit}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
