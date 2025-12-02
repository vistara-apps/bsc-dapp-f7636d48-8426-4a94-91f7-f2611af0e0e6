'use client';

import { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {variant === 'default' && <Navigation />}
      <main className="flex-1">
        {children}
      </main>
      {variant === 'default' && <Footer />}
    </div>
  );
}
