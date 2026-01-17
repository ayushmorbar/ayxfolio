'use client';

import { cn } from '@/lib/utils/cn';

interface NavbarToggleProps {
  isOpen: boolean;
  toggle: () => void;
}

/**
 * Mobile navbar toggle button with animated hamburger icon
 * Refactored to use Tailwind CSS
 */
export function NavbarToggle({ isOpen, toggle }: NavbarToggleProps) {
  return (
    <button
      className={cn(
        'relative z-50 flex flex-col justify-center gap-1.5 p-2 sm:hidden border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'
      )}
      type="button"
      aria-label="Toggle navigation"
      onClick={toggle}
    >
      <span
        className={cn(
          'block w-5 h-0.5 bg-gray-600 dark:bg-gray-300 transition-transform duration-300',
          isOpen && 'rotate-45 translate-y-2'
        )}
      />
      <span
        className={cn(
          'block w-5 h-0.5 bg-gray-600 dark:bg-gray-300 transition-opacity duration-300',
          isOpen && 'opacity-0'
        )}
      />
      <span
        className={cn(
          'block w-5 h-0.5 bg-gray-600 dark:bg-gray-300 transition-transform duration-300',
          isOpen && '-rotate-45 -translate-y-2'
        )}
      />
    </button>
  );
}
