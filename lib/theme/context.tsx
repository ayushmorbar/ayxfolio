'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ThemeSetting = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeContextType {
  /** Current theme setting (system/light/dark) */
  themeSetting: ThemeSetting;
  /** Resolved theme based on setting and system preference */
  resolvedTheme: ResolvedTheme;
  /** Update the theme setting */
  setThemeSetting: (theme: ThemeSetting) => void;
  /** Toggle through themes: system → light → dark → system */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'theme';

/**
 * Get system color scheme preference
 */
function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Resolve theme based on setting
 */
function resolveTheme(setting: ThemeSetting): ResolvedTheme {
  if (setting === 'system') {
    return getSystemTheme();
  }
  return setting;
}

/**
 * Apply theme to document
 */
function applyTheme(resolved: ResolvedTheme, setting: ThemeSetting): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;

  // Add transition class for smooth theme change
  root.classList.add('theme-transition');

  // Set data attributes (matching al-folio conventions)
  root.setAttribute('data-theme', resolved);
  root.setAttribute('data-theme-setting', setting);

  // Set color-scheme for native elements
  root.style.setProperty('color-scheme', resolved);

  // Remove transition class after animation completes
  setTimeout(() => {
    root.classList.remove('theme-transition');
  }, 500);
}

interface ThemeProviderProps {
  children: ReactNode;
  /** Default theme setting if not stored */
  defaultTheme?: ThemeSetting;
  /** Storage key for persisting theme */
  storageKey?: string;
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = THEME_STORAGE_KEY,
}: ThemeProviderProps) {
  const [themeSetting, setThemeSettingState] = useState<ThemeSetting>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    setMounted(true);

    const stored = localStorage.getItem(storageKey);
    if (stored && ['system', 'light', 'dark'].includes(stored)) {
      setThemeSettingState(stored as ThemeSetting);
    }
  }, [storageKey]);

  // Resolve and apply theme when setting changes
  useEffect(() => {
    if (!mounted) return;

    const resolved = resolveTheme(themeSetting);
    setResolvedTheme(resolved);
    applyTheme(resolved, themeSetting);
  }, [themeSetting, mounted]);

  // Listen for system preference changes
  useEffect(() => {
    if (!mounted) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handler = (e: MediaQueryListEvent) => {
      if (themeSetting === 'system') {
        const resolved = e.matches ? 'dark' : 'light';
        setResolvedTheme(resolved);
        applyTheme(resolved, 'system');
      }
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [themeSetting, mounted]);

  // Persist theme setting
  const setThemeSetting = useCallback(
    (theme: ThemeSetting) => {
      localStorage.setItem(storageKey, theme);
      setThemeSettingState(theme);
    },
    [storageKey]
  );

  // Toggle through themes
  const toggleTheme = useCallback(() => {
    const next: ThemeSetting =
      themeSetting === 'system' ? 'light' : themeSetting === 'light' ? 'dark' : 'system';
    setThemeSetting(next);
  }, [themeSetting, setThemeSetting]);

  const value = useMemo(
    () => ({
      themeSetting,
      resolvedTheme,
      setThemeSetting,
      toggleTheme,
    }),
    [themeSetting, resolvedTheme, setThemeSetting, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Hook to access theme context
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
