
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu, Search, LockKeyhole, X } from 'lucide-react';
import { CATEGORIES, slugify } from '@/data/mock-data';
import { MysteryModal } from '@/components/MysteryModal';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMysteryModalOpen, setIsMysteryModalOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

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

  const navLinks = CATEGORIES.map(category => ({
    href: category === 'New' ? 'https://example.com/new-releases' : `/category/${slugify(category)}`,
    label: category,
    isExternal: category === 'New',
  }));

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
              {navLinks.map((link) => 
                link.isExternal ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "px-2 py-1 lg:px-3 rounded-md text-sm font-medium transition-colors whitespace-nowrap",
                      "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    )}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-2 py-1 lg:px-3 rounded-md text-sm font-medium transition-colors whitespace-nowrap",
                      pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/category/')
                        ? "bg-primary text-primary-foreground" 
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              )}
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
                onClick={() => setIsMysteryModalOpen(true)}
                aria-label="Open Admin Panel"
                className="text-muted-foreground hover:text-primary"
              >
                <LockKeyhole className="h-5 w-5" />
              </Button>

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
                        {navLinks.map((link) => 
                          link.isExternal ? (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsSheetOpen(false)}
                              className={cn(
                                "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                                "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                              )}
                            >
                              {link.label}
                            </a>
                          ) : (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setIsSheetOpen(false)}
                              className={cn(
                                "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                                pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/category/')
                                  ? "bg-primary text-primary-foreground"
                                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                              )}
                            >
                              {link.label}
                            </Link>
                          )
                        )}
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
