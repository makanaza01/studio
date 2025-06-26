
'use client';

import { useState } from 'react';
import { useComments } from '@/hooks/use-comments';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Send, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useUserProfile } from '@/hooks/use-user-profile';

interface CommentsSectionProps {
  movieId: string;
}

export function CommentsSection({ movieId }: CommentsSectionProps) {
  const { comments, postComment, isPosting } = useComments(movieId);
  const { profile } = useUserProfile(); // Get current user's profile
  const [newCommentText, setNewCommentText] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentText.trim() && !isPosting) {
      postComment(newCommentText);
      setNewCommentText('');
    }
  };

  return (
    <Card className="mt-12 md:mt-16">
      <CardHeader>
        <CardTitle className="text-2xl font-headline font-semibold text-primary flex items-center">
          <MessageSquare className="mr-3 h-6 w-6" />
          Comments ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8">
          <div className="flex gap-4 items-start">
             <Avatar>
                <AvatarImage src={profile.avatarDataUrl} alt="Your Avatar" data-ai-hint="user avatar" />
                <AvatarFallback>{profile.name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <Textarea
              placeholder="Add a public comment..."
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              rows={2}
              className="flex-grow bg-input"
              disabled={isPosting}
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={!newCommentText.trim() || isPosting}>
              {isPosting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                 <>
                  <Send className="mr-2 h-4 w-4" />
                  Comment
                </>
              )}
            </Button>
          </div>
        </form>

        <div className="space-y-6">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={comment.avatarUrl} alt={`${comment.author}'s avatar`} data-ai-hint="user avatar" />
                  <AvatarFallback>{comment.author.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="font-semibold text-foreground">{comment.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                  <p className="text-sm text-foreground/90 mt-1 whitespace-pre-wrap">{comment.text}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-4">
              Be the first to leave a comment!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
