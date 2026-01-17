/**
 * Reading Time Utility
 * Calculate estimated reading time for content
 */

/**
 * Calculate reading time for a text string
 * Average reading speed: 200 words per minute
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/**
 * Format reading time as a human-readable string
 */
export function formatReadingTime(minutes: number): string {
  if (minutes <= 1) {
    return '1 min read';
  }
  return `${minutes} min read`;
}
