
'use client';

import { useState, ChangeEvent, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { User, ShieldCheck } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUserProfile } from '@/hooks/use-user-profile';

interface UserAccount {
  email: string;
  passwordHash: string;
}

export default function AccountPage() {
  const { toast } = useToast();
  const { profile, updateUserProfile } = useUserProfile();
  const [currentUserEmail] = useState('user@example.com'); // Placeholder
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Local state for form inputs, initialized from the profile hook
  const [userName, setUserName] = useState(profile.name);
  const [avatarPreview, setAvatarPreview] = useState(profile.avatarDataUrl);

  // Effect to sync local state if the profile changes from another tab/component
  useEffect(() => {
    setUserName(profile.name);
    setAvatarPreview(profile.avatarDataUrl);
  }, [profile]);


  const handleProfileUpdate = () => {
    // Only update if there are changes
    if (userName !== profile.name || avatarPreview !== profile.avatarDataUrl) {
      updateUserProfile({ name: userName, avatarDataUrl: avatarPreview });
      toast({
        title: 'Profile Updated',
        description: 'Your name and profile picture have been saved.',
      });
    }
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      toast({ title: 'Passwords do not match', variant: 'destructive' });
      return;
    }
    if (newPassword.length < 6) {
        toast({ title: 'Password too short', description: 'Please use at least 6 characters.', variant: 'destructive' });
        return;
    }

    try {
        const storedUsersRaw = localStorage.getItem('roflixAccounts');
        let storedUsers: UserAccount[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        const userIndex = 0; // Simplified for demo

        if (userIndex !== -1 && storedUsers.length > 0) {
            storedUsers[userIndex].passwordHash = `sim_hash_${newPassword}`;
            localStorage.setItem('roflixAccounts', JSON.stringify(storedUsers));
            
            toast({
                title: 'Password Updated',
                description: `Your password has been successfully changed.`,
            });
            setNewPassword('');
            setConfirmPassword('');
        } else {
            toast({
                title: 'User Not Found',
                description: 'Could not find a user account to update.',
                variant: 'destructive',
            });
        }
    } catch (error) {
        toast({
            title: 'An Error Occurred',
            description: 'Could not update your password.',
            variant: 'destructive',
        });
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary flex items-center">
          <User className="mr-3 h-8 w-8" />
          Manage Account
        </h1>
        <p className="text-muted-foreground mt-2">View and update your account details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your public profile details. Your name and picture will appear in comments.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                    <AvatarImage src={avatarPreview} alt="User avatar" data-ai-hint="user avatar" />
                    <AvatarFallback>{userName.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-grow space-y-2">
                    <Label htmlFor="avatar-upload">Profile Picture</Label>
                    <Input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarChange} />
                    <p className="text-xs text-muted-foreground">Upload a new image for your profile.</p>
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="username">Display Name</Label>
                <Input id="username" type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
            </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={currentUserEmail} disabled />
            <p className="text-xs text-muted-foreground">Email addresses cannot be changed in this demo.</p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
            <Button onClick={handleProfileUpdate}>Save Profile</Button>
        </CardFooter>
      </Card>
      
      <Separator className="my-8" />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center"><ShieldCheck className="mr-2 h-5 w-5 text-primary"/> Security</CardTitle>
          <CardDescription>Change your password.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2">
            <Label htmlFor="new-password">New Password</Label>
            <Input 
                id="new-password" 
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            <Input 
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button>Update Password</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This will update the password for your account. You will need to use the new password to log in next time.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handlePasswordChange}>Confirm Change</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </CardFooter>
      </Card>
    </div>
  );
}
