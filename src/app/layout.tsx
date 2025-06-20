import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/Navbar'; // Import the new Navbar
import { AppFooter } from '@/components/app-footer'; // Ensure footer is imported
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', // Optional: if you want to use it as a CSS variable
});

export const metadata: Metadata = {
  title: 'Roflix - Movies & Shows',
  description: 'Your ultimate destination for movies and shows.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <head>
        {/* Removed Google Fonts preconnects as Inter is now self-hosted via next/font */}
      </head>
      <body className="font-sans antialiased bg-background text-foreground flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16 md:pt-20"> {/* Add padding top for fixed navbar */}
          {children}
        </main>
        <AppFooter />
        <Toaster />
      </body>
    </html>
  );
}
