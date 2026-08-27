'use client';

import React from 'react';
import Link from 'next/link';

export function Navigation() {
  return (
    <nav className="bg-white border-b border-trace-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold text-trace-900">
          TRACE
        </Link>

        <div className="flex gap-4">
          <Link href="/dashboard" className="text-trace-600 hover:text-trace-900">
            Dashboard
          </Link>
          <Link href="/dashboard/search" className="text-trace-600 hover:text-trace-900">
            Search
          </Link>
          <Link href="/dashboard/footprint" className="text-trace-600 hover:text-trace-900">
            Footprint
          </Link>
          <Link href="/settings" className="text-trace-600 hover:text-trace-900">
            Settings
          </Link>
        </div>
      </div>
    </nav>
  );
}
