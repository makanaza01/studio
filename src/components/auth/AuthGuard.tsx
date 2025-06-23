'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { AppFooter } from '@/components/app-footer';

const PUBLIC_ROUTES = ['/login', '/signup'];

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthCheckComplete, setIsAuthCheckComplete] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const handleAuthChange = () => {
        const user = localStorage.getItem('roflixUser');
        setIsAuthenticated(!!user);
    };

    // Listen for storage changes from other tabs
    window.addEventListener('storage', handleAuthChange);
    
    // Initial check
    handleAuthChange();
    setIsAuthCheckComplete(true);

    return () => {
        window.removeEventListener('storage', handleAuthChange)
    }
  }, []);

  useEffect(() => {
    if (!isAuthCheckComplete) return;

    const isPublicPath = PUBLIC_ROUTES.includes(pathname);

    // If trying to access a protected route and not logged in, redirect to login
    if (!isAuthenticated && !isPublicPath) {
      router.push('/login');
    }

    // If logged in and trying to access a public route (like /login), redirect to home
    if (isAuthenticated && isPublicPath) {
        router.push('/');
    }
  }, [isAuthCheckComplete, isAuthenticated, pathname, router]);

  // Render a loading state or null while checking auth to prevent content flash
  if (!isAuthCheckComplete) {
    return null; // Or a full-page loader
  }
  
  const isPublicPath = PUBLIC_ROUTES.includes(pathname);
  
  // If we are on a public path and not authenticated, render children (the login/signup page)
  if (!isAuthenticated && isPublicPath) {
    return <>{children}</>;
  }
  
  // If we are authenticated and on a protected path, render children with layout
  if (isAuthenticated && !isPublicPath) {
     return (
      <>
        <Navbar />
        <main className="flex-grow pt-16 md:pt-20"> 
          {children}
        </main>
        <AppFooter />
      </>
    );
  }

  // Otherwise, render nothing (as a redirect is in progress)
  return null;
}
