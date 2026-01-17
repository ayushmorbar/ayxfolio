'use client';

/**
 * Search button that opens the search modal
 */

import { useCallback } from 'react';

export function SearchButton() {
  const handleOpen = useCallback(() => {
    // Dispatch event to open NinjaKeys
    window.dispatchEvent(new CustomEvent('open-ninja-keys'));
  }, []);

  return (
    <button
      className="p-2 text-gray-500 dark:text-gray-400 hover:text-orange-color dark:hover:text-orange-color transition-colors focus:outline-none flex items-center gap-2"
      type="button"
      title="Search (Ctrl+K)"
      aria-label="Open search"
      onClick={handleOpen}
    >
      <span className="flex items-center gap-1 font-mono text-sm">
        <kbd className="border border-gray-300 dark:border-gray-600 rounded px-1 text-xs">⌘K</kbd>
        <i className="ti ti-search" />
      </span>
    </button>
  );
}
