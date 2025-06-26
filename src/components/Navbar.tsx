
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, Search, LockKeyhole, X, Download, LockOpen, LogOut, User, Heart } from 'lucide-react';
import { MysteryModal } from '@/components/MysteryModal';
import { cn } from '@/lib/utils';
import { useAdmin } from '@/components/admin/AdminProvider';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


export function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMysteryModalOpen, setIsMysteryModalOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { isGoldenAdmin, logout: logoutAdmin } = useAdmin();
  const { toast } = useToast();

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setIsSheetOpen(false); 
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsSheetOpen(false); 
  }, [pathname]);

  const handleAdminLockClick = () => {
    if (isGoldenAdmin) {
      logoutAdmin();
      toast({
        title: "Admin Mode Deactivated",
        description: "You have returned to normal user mode.",
      });
    } else {
      setIsMysteryModalOpen(true);
    }
  };

  const handleLogout = () => {
    // AuthGuard will listen for this and handle the redirect.
    localStorage.removeItem('roflixUser');
    logoutAdmin(); // Also log out of admin mode if active
    toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
    });
    // Manually trigger a storage event for the AuthGuard in the same tab to pick it up.
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-background/90 shadow-lg backdrop-blur-sm" : "bg-transparent"
      )}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center">
              <Logo />
            </div>

            <div className="hidden md:flex md:ml-6 md:items-center md:space-x-1 lg:space-x-2 flex-wrap">
              {/* Category links removed for a cleaner UI */}
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-3">
              <form onSubmit={handleSearchSubmit} className="hidden sm:block relative">
                <Input
                  type="search"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-9 pr-10 w-32 md:w-48 bg-card focus:bg-background/80 placeholder:text-muted-foreground"
                  aria-label="Search movies and shows"
                />
                <Button type="submit" variant="ghost" size="icon" className="absolute right-0 top-0 h-9 w-9 text-muted-foreground hover:text-primary" aria-label="Submit search">
                  <Search className="h-4 w-4" />
                </Button>
              </form>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={handleAdminLockClick}
                aria-label={isGoldenAdmin ? "Exit Admin Panel" : "Open Admin Panel"}
                className={cn(
                  "hidden sm:inline-flex text-muted-foreground hover:text-primary",
                  isGoldenAdmin && "text-primary hover:text-primary/80"
                )}
              >
                {isGoldenAdmin ? <LockOpen className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Open user menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account"><User className="mr-2 h-4 w-4" />Manage Account</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/downloads"><Download className="mr-2 h-4 w-4" />My Downloads</Link>
                  </DropdownMenuItem>
                   <DropdownMenuItem asChild>
                    <Link href="/liked"><Heart className="mr-2 h-4 w-4" />My Liked Videos</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>


              <div className="md:hidden">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Open menu" className="text-muted-foreground hover:text-foreground">
                      <Menu className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[280px] bg-background p-0">
                    <div className="flex justify-between items-center p-4 border-b">
                       <Logo />
                       <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                           <X className="h-5 w-5" />
                         </Button>
                       </SheetClose>
                    </div>
                    <div className="p-4 space-y-3">
                      <form onSubmit={handleSearchSubmit} className="relative sm:hidden">
                        <Input
                          type="search"
                          placeholder="Search titles..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="h-10 pr-10 w-full bg-card focus:bg-background/80 placeholder:text-muted-foreground"
                          aria-label="Search movies and shows"
                        />
                        <Button type="submit" variant="ghost" size="icon" className="absolute right-0 top-0 h-10 w-10 text-muted-foreground hover:text-primary" aria-label="Submit search">
                          <Search className="h-5 w-5" />
                        </Button>
                      </form>
                      <nav className="flex flex-col space-y-2">
                        <SheetClose asChild>
                           <Link href="/account" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            <User className="h-5 w-5" />
                            Manage Account
                          </Link>
                        </SheetClose>
                         <SheetClose asChild>
                           <Link href="/downloads" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            <Download className="h-5 w-5" />
                            My Downloads
                          </Link>
                        </SheetClose>
                         <SheetClose asChild>
                           <Link href="/liked" className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            <Heart className="h-5 w-5" />
                            My Liked Videos
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                           <button onClick={handleAdminLockClick} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                            {isGoldenAdmin ? <LockOpen className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}
                            {isGoldenAdmin ? "Exit Admin Mode" : "Admin Panel"}
                          </button>
                        </SheetClose>
                        <button onClick={() => { handleLogout(); setIsSheetOpen(false); }} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground">
                            <LogOut className="h-5 w-5" />
                            Logout
                        </button>
                      </nav>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <MysteryModal isOpen={isMysteryModalOpen} onOpenChange={setIsMysteryModalOpen} />
    </>
  );
}
