'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-trace-50">
        <div className="max-w-7xl mx-auto px-4 py-8">{children}</div>
      </main>
    </>
  );
}
