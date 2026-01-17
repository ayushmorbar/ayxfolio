/**
 * Content Utilities
 * Helpers for content processing (reading time, excerpts, TOC, etc.)
 */

const WORDS_PER_MINUTE = 200;

export interface TOCItem {
    id: string;
    title: string;
    level: number;
}

/**
 * Calculate reading time in minutes
 */
export function calculateReadingTime(text: string): number {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / WORDS_PER_MINUTE);
    return Math.max(1, minutes);
}

/**
 * Format reading time as human-readable string
 */
export function formatReadingTime(minutes: number): string {
    if (minutes === 1) return '1 min read';
    return `${minutes} min read`;
}

/**
 * Generate excerpt from text
 */
export function generateExcerpt(text: string, maxLength = 160): string {
    // Remove markdown syntax
    const plainText = text
        .replace(/#{1,6}\s+/g, '') // Remove headers
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links
        .replace(/[*_~`]/g, '') // Remove emphasis
        .replace(/\n+/g, ' ') // Replace newlines with spaces
        .trim();

    if (plainText.length <= maxLength) {
        return plainText;
    }

    // Find last complete word before maxLength
    const truncated = plainText.substring(0, maxLength);
    const lastSpace = truncated.lastIndexOf(' ');

    return lastSpace > 0 ? `${truncated.substring(0, lastSpace)}...` : `${truncated}...`;
}

/**
 * Generate table of contents from markdown headings
 */
export function generateTableOfContents(markdown: string): TOCItem[] {
    const headingRegex = /^(#{1,6})\s+(.+)$/gm;
    const toc: TOCItem[] = [];
    let match;

    while ((match = headingRegex.exec(markdown)) !== null) {
        if (!match[1] || !match[2]) continue; // Type guard

        const level = match[1].length;
        const title = match[2].trim();
        const id = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        toc.push({ id, title, level });
    }

    return toc;
}

/**
 * Count words in text
 */
export function countWords(text: string): number {
    return text.trim().split(/\s+/).length;
}

/**
 * Estimate reading progress percentage
 */
export function calculateReadingProgress(scrollY: number, contentHeight: number): number {
    if (typeof window === 'undefined') return 0;

    const windowHeight = window.innerHeight;
    const scrollableHeight = contentHeight - windowHeight;

    if (scrollableHeight <= 0) return 100;

    const progress = (scrollY / scrollableHeight) * 100;
    return Math.min(100, Math.max(0, progress));
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date, format: 'short' | 'long' | 'iso' = 'long'): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    switch (format) {
        case 'short':
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        case 'iso': {
            const isoDate = d.toISOString().split('T')[0];
            return isoDate || '';
        }
        case 'long':
        default:
            return d.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
    }
}

/**
 * Sanitize HTML (basic)
 */
export function sanitizeHTML(html: string): string {
    const sanitized = html
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
    return sanitized;
}
