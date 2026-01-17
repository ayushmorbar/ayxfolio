/**
 * Text Utilities
 * Equivalent to Jekyll remove-accents.rb plugin
 * Uses Unicode normalization for accent removal
 */

/**
 * Remove accents from a string (transliterate)
 * Equivalent to Jekyll's remove_accents filter
 *
 * @example
 * removeAccents('café') // 'cafe'
 * removeAccents('München') // 'Munchen'
 */
export function removeAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Slugify a string for URLs
 */
export function slugify(str: string): string {
  return removeAccents(str)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Clean BibTeX content by removing custom fields
 * Equivalent to Jekyll's hideCustomBibtex filter
 *
 * @param bibtex Raw BibTeX string
 * @param filteredKeywords Keywords to remove (e.g., ['preview', 'selected', 'pdf'])
 */
export function hideCustomBibtex(
  bibtex: string,
  filteredKeywords: string[] = [
    'preview',
    'selected',
    'pdf',
    'code',
    'slides',
    'poster',
    'video',
    'html',
    'blog',
    'website',
    'supp',
    'dimensions',
    'altmetric',
    'arxiv',
    'bibtex_show',
    'abbr',
  ]
): string {
  let result = bibtex;

  // Remove lines containing filtered keywords
  for (const keyword of filteredKeywords) {
    const regex = new RegExp(`^.*\\b${keyword}\\b\\s*=\\s*\\{.*$\\n?`, 'gm');
    result = result.replace(regex, '');
  }

  // Clean superscripts in author lists (*, †, ‡, §, ¶, ‖, &, ^)
  result = result.replace(/^.*\bauthor\b\s*=\s*\{.*$/gm, (line) => {
    return line.replace(/[*†‡§¶‖&^]/g, '');
  });

  return result;
}

/**
 * Format number to human readable (K, M, B)
 */
export function numberToHuman(num: number): string {
  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
}
