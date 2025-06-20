"use client";

import React, { useState, useEffect } from 'react';

export function AppFooter() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-8 border-t border-border mt-16">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {year !== null ? year : new Date().getFullYear()} Roflix. All rights reserved.</p>
        <p className="text-xs mt-1">Your ultimate destination for movies and shows.</p>
      </div>
    </footer>
  );
}
