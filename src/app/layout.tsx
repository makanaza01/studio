import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter, Space_Grotesk } from 'next/font/google';
import { AdminProvider } from '@/components/admin/AdminProvider';
import { AuthGuard } from '@/components/auth/AuthGuard';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weights: ['400', '500', '600', '700']
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
  weights: ['400', '500', '700']
});

export const metadata: Metadata = {
  title: 'Roflix - Movies & Shows',
  description: 'Your ultimate destination for movies and shows.',
  icons: {
    // icon: '/favicon.ico', // Example, if you add a favicon
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
      </head>
      <body className="font-body antialiased bg-background text-foreground flex flex-col min-h-screen selection:bg-primary selection:text-primary-foreground">
        <AdminProvider>
          <AuthGuard>{children}</AuthGuard>
          <Toaster />
        </AdminProvider>
      </body>
    </html>
  );
}
