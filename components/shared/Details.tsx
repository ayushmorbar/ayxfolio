/**
 * Details Component
 * Collapsible details/summary - equivalent to Jekyll details.rb plugin
 *
 * Usage in MDX:
 * <Details summary="Click to expand">
 *   Hidden content here...
 * </Details>
 */

'use client';

import { useState, type ReactNode } from 'react';

interface DetailsProps {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Details({ summary, children, defaultOpen = false }: DetailsProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <details
      className="group border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden my-4"
      open={isOpen}
      onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="cursor-pointer bg-gray-50 dark:bg-gray-800 p-3 font-medium flex items-center list-none hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none">
        <i
          className={`ti ti-chevron-${isOpen ? 'down' : 'right'} me-2 transition-transform duration-200`}
        />
        {summary}
      </summary>
      <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        {children}
      </div>
    </details>
  );
}
