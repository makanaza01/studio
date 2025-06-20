"use client";

import React, { useState, useEffect } from 'react';

export function AppFooter() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {year !== null ? year : new Date().getFullYear()} Your Awesome App. All rights reserved.</p>
      </div>
    </footer>
  );
}
