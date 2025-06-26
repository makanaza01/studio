
"use client";

import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { FeedbackDialog } from './FeedbackDialog';

export function AppFooter() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-8 border-t border-border/50 mt-12 md:mt-16 bg-card">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <div className="flex justify-center mb-4">
          <Logo />
        </div>
        <p className="text-sm">&copy; {year || ''} Roflix. All rights reserved.</p>
        <p className="text-xs mt-1">Created by idemudia Cristiano</p>
        <p className="text-xs mt-1">Your ultimate destination for movies and shows. Built for fun.</p>
        <div className="mt-4">
          <FeedbackDialog />
        </div>
      </div>
    </footer>
  );
}
