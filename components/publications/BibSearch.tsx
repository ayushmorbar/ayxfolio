'use client';

/**
 * Bibliography Search Component
 * Search input for filtering publications
 */

import { useCallback, useState } from 'react';

interface BibSearchProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export default function BibSearch({
  onSearch,
  placeholder = 'Search publications...',
}: BibSearchProps) {
  const [query, setQuery] = useState('');

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setQuery(value);
      onSearch(value);
    },
    [onSearch]
  );

  const handleClear = useCallback(() => {
    setQuery('');
    onSearch('');
  }, [onSearch]);

  return (
    <div className="mb-8">
      <div className="relative max-w-xl mx-auto">
        <input
          type="text"
          className="w-full px-4 py-3 pl-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-color focus:border-transparent transition-all"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          aria-label="Search publications"
        />
        <i className="ti ti-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        {query && (
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <i className="ti ti-x" />
          </button>
        )}
      </div>
    </div>
  );
}
