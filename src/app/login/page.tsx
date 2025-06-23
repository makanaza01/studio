
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// We'll check against accounts stored in localStorage
interface UserAccount {
  email: string;
  // In a real app, this would be a securely generated hash.
  // Here we just prepend a string to simulate it.
  passwordHash: string;
}


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // First, check for the hardcoded admin credentials
    if (email === 'admin@roflix.com' && password === 'password') {
      localStorage.setItem('roflixUser', 'true');
      toast({
        title: 'Login Successful',
        description: 'Welcome back, Admin!',
      });
      window.dispatchEvent(new Event("storage"));
      router.push('/');
      return;
    }

    // Next, check against accounts created via the signup page
    try {
        const storedUsersRaw = localStorage.getItem('roflixAccounts');
        const storedUsers: UserAccount[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];

        const user = storedUsers.find(u => u.email === email);

        // Simulate checking the "hashed" password
        if (user && user.passwordHash === `sim_hash_${password}`) {
            localStorage.setItem('roflixUser', 'true');
            toast({
                title: 'Login Successful',
                description: 'Welcome back to Roflix!',
            });
            window.dispatchEvent(new Event("storage"));
            router.push('/');
        } else {
            toast({
                title: 'Login Failed',
                description: 'Invalid email or password. Please try again.',
                variant: 'destructive',
            });
        }
    } catch (error) {
        console.error("Login error:", error);
        toast({
            title: 'An Error Occurred',
            description: 'Could not log you in. Please try again later.',
            variant: 'destructive',
        });
    }
  };

  const handlePasswordReset = () => {
    if (!resetEmail) {
        toast({ title: 'Email Required', description: 'Please enter your email address.', variant: 'destructive'});
        return;
    }

    try {
        const storedUsersRaw = localStorage.getItem('roflixAccounts');
        let storedUsers: UserAccount[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];

        const userIndex = storedUsers.findIndex(u => u.email === resetEmail);

        if (userIndex !== -1) {
            const newPassword = 'password123';
            storedUsers[userIndex].passwordHash = `sim_hash_${newPassword}`;
            localStorage.setItem('roflixAccounts', JSON.stringify(storedUsers));
            
            toast({
                title: 'Password "Reset"',
                description: `The password for ${resetEmail} has been reset to "${newPassword}".`,
            });
            setIsResetDialogOpen(false); // Close the dialog
            setResetEmail(''); // Clear the input
        } else {
            toast({
                title: 'User Not Found',
                description: 'No account found with that email address.',
                variant: 'destructive',
            });
        }
    } catch (error) {
        console.error("Password reset error:", error);
        toast({
            title: 'An Error Occurred',
            description: 'Could not reset password. Please try again later.',
            variant: 'destructive',
        });
    }
  };


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8">
        <Logo />
      </div>
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-primary">
            🔥 Welcome to Roflix 🔥
          </CardTitle>
          <CardDescription className="pt-2 text-base text-muted-foreground">
            Your Roblox Movie & Series Streaming Hub
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-foreground/80 space-y-3 text-left">
            <p>
              Sign in to explore epic Roblox content — from thrillers and comedies to mystery-packed series made by creators like Tan Feelz, Makanaza, and more.
            </p>
            <p>
              🎮 Whether you're watching solo or sharing the screen with your squad, Roflix lets you stream, save favorites, and pick up right where you left off.
            </p>
            <p>
              ➕ Use "Add Account" to switch between profiles — perfect for friends or family using the same device.
            </p>
             <p>
              Ready to get started? Log in below or create a free account to start streaming!
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                     <Dialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="link" type="button" className="text-sm p-0 h-auto text-primary hover:underline">
                          Forgot Password?
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                              <DialogTitle>Reset Password (Demo)</DialogTitle>
                              <DialogDescription>
                                  Enter your email to reset your password to a default value ('password123'). In a real app, this would send a reset link.
                              </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-2">
                              <Label htmlFor="reset-email" className="sr-only">Email</Label>
                              <Input
                                  id="reset-email"
                                  type="email"
                                  placeholder="you@example.com"
                                  value={resetEmail}
                                  onChange={(e) => setResetEmail(e.target.value)}
                              />
                          </div>
                          <DialogFooter>
                              <Button type="button" variant="outline" onClick={() => setIsResetDialogOpen(false)}>Cancel</Button>
                              <Button type="button" onClick={handlePasswordReset}>Reset Password</Button>
                          </DialogFooter>
                      </DialogContent>
                    </Dialog>
                </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" size="lg">
              Login
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4">
           <div className="text-center text-sm text-muted-foreground">
             Don't have an account?{' '}
            <Link href="/signup" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </div>
          <Button variant="outline" className="w-full">
            Add Account
          </Button>
        </CardFooter>
      </Card>
      <Card className="w-full max-w-lg mt-4 bg-card border-primary/20">
        <CardHeader>
            <CardTitle className="text-base font-semibold text-center text-primary">Demo Credentials</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-center text-muted-foreground">
          <p>Email: <span className="font-mono text-primary/90">admin@roflix.com</span></p>
          <p>Password: <span className="font-mono text-primary/90">password</span></p>
        </CardContent>
      </Card>
    </div>
  );
}
