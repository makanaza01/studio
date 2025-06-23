
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// We'll store user accounts in localStorage for this demo
interface UserAccount {
  email: string;
  // In a real app, this would be a securely generated hash.
  // Here we just prepend a string to simulate it.
  passwordHash: string;
}

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '' });

  // Password strength checker effect
  useEffect(() => {
    let score = 0;
    let label = 'Weak';
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    };

    const passedChecks = Object.values(checks).filter(Boolean).length;

    if (passedChecks >= 4 && password.length >= 12) {
      score = 100;
      label = 'Very Strong';
    } else if (passedChecks >= 3 && password.length >= 8) {
      score = 75;
      label = 'Strong';
    } else if (passedChecks >= 2 && password.length >= 6) {
      score = 50;
      label = 'Medium';
    } else if (password.length > 0) {
      score = 25;
      label = 'Weak';
    } else {
      score = 0;
      label = '';
    }
    setPasswordStrength({ score, label });
  }, [password]);

  const getStrengthColorClass = () => {
    if (passwordStrength.score >= 100) return 'bg-green-500';
    if (passwordStrength.score >= 75) return 'bg-blue-500';
    if (passwordStrength.score >= 50) return 'bg-yellow-500';
    if (passwordStrength.score >= 25) return 'bg-red-500';
    return 'bg-muted';
  };
  
  const handleSuggestPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let newPassword = '';
    for (let i = 0; i < 14; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPassword);
    toast({
      title: 'Password Suggested',
      description: 'A new strong password has been generated for you.',
    });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
     if (!email || !password) {
        toast({ title: 'Signup Failed', description: 'Please fill out all fields.', variant: 'destructive'});
        return;
     }
     if (passwordStrength.score < 50) {
        toast({ title: 'Weak Password', description: 'Please choose a stronger password for security.', variant: 'destructive'});
        return;
     }

     try {
        const existingUsersRaw = localStorage.getItem('roflixAccounts');
        const existingUsers: UserAccount[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
        
        if (existingUsers.some(user => user.email === email)) {
            toast({ title: 'Account Exists', description: 'An account with this email already exists. Please log in.', variant: 'destructive'});
            return;
        }

        const newUser: UserAccount = { email, passwordHash: `sim_hash_${password}` };
        existingUsers.push(newUser);
        localStorage.setItem('roflixAccounts', JSON.stringify(existingUsers));

        localStorage.setItem('roflixUser', 'true');
        toast({ title: 'Account Created!', description: "You're now logged in." });
        window.dispatchEvent(new Event("storage"));
        router.push('/');
     } catch (error) {
        console.error("Signup error:", error);
        toast({ title: 'An Error Occurred', description: 'Could not create your account.', variant: 'destructive'});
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
            Create a Roflix Account
          </CardTitle>
          <CardDescription className="pt-2 text-base text-muted-foreground">
            Join for free and start streaming instantly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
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
                <Button type="button" variant="link" size="sm" className="h-auto p-0 text-xs text-primary" onClick={handleSuggestPassword}>
                    <Wand2 className="mr-1.5 h-3.5 w-3.5"/>
                    Suggest
                </Button>
              </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="Create a strong password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {password.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full transition-all", getStrengthColorClass())}
                        style={{ width: `${passwordStrength.score}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground w-20 text-right shrink-0">{passwordStrength.label}</p>
                  </div>
                </div>
              )}
            </div>
            <Button type="submit" className="w-full" size="lg">
              Create Account
            </Button>
          </form>
        </CardContent>
        <CardFooter>
           <div className="text-center text-sm text-muted-foreground w-full">
             Already have an account?{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Log in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

