'use client';

import React from 'react';
import { Memory, SearchResult } from '../types';
import { formatDate } from '../lib/utils';

interface MemoryCardProps {
  memory: Memory | SearchResult;
  onDelete?: (id: string) => void;
  isSearchResult?: boolean;
}

export function MemoryCard({ memory, onDelete, isSearchResult }: MemoryCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-trace-900 line-clamp-2">
            {memory.title}
          </h3>
          <a
            href={memory.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-trace-500 hover:text-trace-600 truncate block"
          >
            {memory.url}
          </a>
        </div>
        {isSearchResult && 'similarity' in memory && (
          <div className="ml-2 bg-trace-100 px-2 py-1 rounded text-xs font-medium text-trace-700">
            {Math.round((memory.similarity || 0) * 100)}%
          </div>
        )}
      </div>

      {memory.summary && (
        <p className="text-sm text-trace-600 mb-3 line-clamp-2">{memory.summary}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-3">
        {memory.topics?.slice(0, 3).map((topic) => (
          <span
            key={topic}
            className="text-xs bg-trace-100 text-trace-700 px-2 py-1 rounded"
          >
            {topic}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center text-xs text-trace-500">
        <span>{formatDate(memory.capturedAt)}</span>
        {onDelete && (
          <button
            onClick={() => onDelete(memory.id)}
            className="text-red-500 hover:text-red-600"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
