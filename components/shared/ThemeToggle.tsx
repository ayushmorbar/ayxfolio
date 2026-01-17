'use client';

import { useTheme } from '@/lib/theme/context';

/**
 * Theme toggle button
 * Cycles through: system → light → dark → system
 * Matches al-folio theme toggle behavior and icons
 */
export function ThemeToggle() {
  const { themeSetting, toggleTheme } = useTheme();

  return (
    <button
      id="light-toggle"
      className="p-2 text-gray-500 dark:text-gray-400 hover:text-orange-color dark:hover:text-orange-color transition-colors focus:outline-none"
      type="button"
      title="Change theme"
      aria-label={`Current theme: ${themeSetting}. Click to change.`}
      onClick={toggleTheme}
    >
      {/* System theme icon */}
      <i
        className="ti ti-sun-moon"
        id="light-toggle-system"
        style={{ display: themeSetting === 'system' ? 'block' : 'none' }}
      />
      {/* Dark theme icon */}
      <i
        className="ti ti-moon-filled"
        id="light-toggle-dark"
        style={{ display: themeSetting === 'dark' ? 'block' : 'none' }}
      />
      {/* Light theme icon */}
      <i
        className="ti ti-sun-filled"
        id="light-toggle-light"
        style={{ display: themeSetting === 'light' ? 'block' : 'none' }}
      />
    </button>
  );
}
