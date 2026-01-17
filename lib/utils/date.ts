import { format, formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Format a date string for display
 * @param date - ISO date string or Date object
 * @param formatString - date-fns format string
 */
export function formatDate(date: string | Date, formatString = 'MMMM d, yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatString);
}

/**
 * Format date as relative time (e.g., "2 days ago")
 */
export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

/**
 * Get year from date
 */
export function getYear(date: string | Date): number {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return d.getFullYear();
}

/**
 * Format date for blog post display (e.g., "January 15, 2026")
 */
export function formatBlogDate(date: string | Date): string {
  return formatDate(date, 'MMMM d, yyyy');
}

/**
 * Format date for post meta (e.g., "Created on January 15, 2026")
 */
export function formatPostMeta(date: string | Date, prefix = 'Created on'): string {
  return `${prefix} ${formatBlogDate(date)}`;
}

/**
 * Format month name from date
 */
export function formatMonth(date: string | Date): string {
  return formatDate(date, 'MMMM');
}
