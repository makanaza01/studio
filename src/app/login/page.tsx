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

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Check against specific credentials for demo purposes
    if (email === 'admin@roflix.com' && password === 'password') {
      // Simulate successful login
      localStorage.setItem('roflixUser', 'true');
      toast({
        title: 'Login Successful',
        description: 'Welcome back to Roflix!',
      });
      // Dispatch a storage event to notify the AuthGuard in the same tab
      window.dispatchEvent(new Event("storage"));
      router.push('/');
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid email or password. Please try again.',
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
                    <Link href="#" className="text-sm text-primary hover:underline">
                        Forgot Password?
                    </Link>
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
