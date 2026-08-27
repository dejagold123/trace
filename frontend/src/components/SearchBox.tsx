'use client';

import React, { useState } from 'react';
import { useSearchMemories } from '../hooks/useMemories';
import { Search } from 'lucide-react';

interface SearchBoxProps {
  onResults?: (results: any[]) => void;
}

export function SearchBox({ onResults }: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const searchMutation = useSearchMemories();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const results = await searchMutation.mutateAsync(query);
      onResults?.(results);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What are you trying to remember?"
          className="w-full px-4 py-3 pl-12 border border-trace-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-trace-500 focus:border-transparent"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-trace-400 h-5 w-5" />
        <button
          type="submit"
          disabled={searchMutation.isPending}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-trace-600 text-white px-4 py-1 rounded hover:bg-trace-700 disabled:opacity-50"
        >
          {searchMutation.isPending ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  );
}
