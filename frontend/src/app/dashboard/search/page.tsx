'use client';

import React from 'react';
import { SearchBox } from '@/components/SearchBox';
import { MemoryCard } from '@/components/MemoryCard';
import { useState } from 'react';

export default function SearchPage() {
  const [results, setResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (newResults: any[]) => {
    setResults(newResults);
    setHasSearched(true);
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-trace-900 mb-2">Memory Search</h1>
        <p className="text-trace-600">Ask me anything about what you've researched</p>
      </div>

      <div className="mb-8">
        <SearchBox onResults={handleSearch} />
      </div>

      {hasSearched && (
        <div>
          {results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-trace-600 text-lg">No memories found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((memory) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  isSearchResult={true}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
