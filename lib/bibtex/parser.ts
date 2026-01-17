/**
 * BibTeX Parser
 * Parses BibTeX files into typed Publication objects
 * Uses citation-js for parsing
 */

import { siteConfig } from '@/lib/config/site';
import Cite from 'citation-js';
import type { Author, CoAuthors, Publication } from './types';

/**
 * Parse author name string into Author object
 */
function parseAuthorName(name: string): Author {
  // citation-js provides names in format "Last, First" or "First Last"
  const parts = name.split(',').map((p) => p.trim());

  let first = '';
  let last = '';

  if (parts.length >= 2) {
    // "Last, First" format
    last = parts[0] ?? '';
    first = parts[1] ?? '';
  } else {
    // "First Last" format
    const nameParts = name.split(' ');
    last = nameParts.pop() ?? '';
    first = nameParts.join(' ');
  }

  return {
    first,
    last,
    full: `${first} ${last}`.trim(),
  };
}

/**
 * Check if an author is the site owner
 */
function isSelfAuthor(author: Author): boolean {
  const selfName = siteConfig.publications?.selfName;
  if (!selfName?.first || !selfName?.last) {
    return false;
  }

  const firstMatch = selfName.first.some((f) =>
    author.first.toLowerCase().includes(f.toLowerCase())
  );

  const lastMatch = selfName.last.some((l) => author.last.toLowerCase().includes(l.toLowerCase()));

  return firstMatch && lastMatch;
}

/**
 * Match author with coauthors data to get URL
 */
function matchCoAuthor(author: Author, coauthors: CoAuthors): string | undefined {
  if (!coauthors || typeof coauthors !== 'object') {
    return undefined;
  }

  for (const coauthor of Object.values(coauthors)) {
    if (!coauthor || !Array.isArray(coauthor.firstname) || !Array.isArray(coauthor.lastname)) {
      continue;
    }

    const firstMatch = coauthor.firstname.some((f) =>
      author.first.toLowerCase().includes(f.toLowerCase())
    );

    const lastMatch = coauthor.lastname.some((l) =>
      author.last.toLowerCase().includes(l.toLowerCase())
    );

    if (firstMatch && lastMatch) {
      return coauthor.url;
    }
  }

  return undefined;
}

/**
 * Parse a BibTeX string into Publication objects
 */
export function parseBibtex(bibtexContent: string, coauthors: CoAuthors = {}): Publication[] {
  const cite = new Cite(bibtexContent);
  const entries = cite.data as Record<string, unknown>[];

  // Manual pass to find selected entries because citation-js might drop custom fields
  const selectedKeys = new Set<string>();
  // Split by @ at start of line to roughly separate entries
  const rawEntries = bibtexContent.split(/^\s*@/m);

  for (const chunk of rawEntries) {
    if (!chunk.trim()) continue;

    // Extract key: look for content between first { and ,
    // chunk starts with "article{key," (the @ is consumed by split)
    const keyMatch = chunk.match(/^[^{]*\{([^,]+),/);
    if (!keyMatch) continue;

    const key = keyMatch[1]?.trim();
    if (!key) continue;

    // Check for selected={true} or selected=true
    if (/selected\s*=\s*(?:\{true\}|"true"|true)/i.test(chunk)) {
      selectedKeys.add(key);
    }
  }

  return entries.map((entry) => {
    // Parse authors
    const authorData = (entry.author as Array<{ given?: string; family?: string }>) || [];
    const authors: Author[] = authorData.map((a) => {
      const author = parseAuthorName(`${a.given || ''} ${a.family || ''}`);
      author.isSelf = isSelfAuthor(author);
      author.url = matchCoAuthor(author, coauthors);
      return author;
    });

    // Extract year from issued date
    const issued = entry.issued as { 'date-parts'?: number[][] } | undefined;
    const year = issued?.['date-parts']?.[0]?.[0] ?? 0;

    const citationKey = String(entry.id || '');

    // Check manual selected set if not in entry
    const isSelected =
      selectedKeys.has(citationKey) || entry.selected === 'true' || entry.selected === true;

    // Build publication object
    const publication: Publication = {
      citationKey,
      entryType: String(entry.type || 'article'),
      title: String(entry.title || ''),
      authors,
      year,

      // Standard BibTeX fields
      journal: entry['container-title'] as string | undefined,
      booktitle: entry['event-title'] as string | undefined,
      volume: entry.volume as string | undefined,
      number: entry.issue as string | undefined,
      pages: entry.page as string | undefined,
      doi: entry.DOI as string | undefined,
      publisher: entry.publisher as string | undefined,

      // Custom fields (these need to be added manually from raw BibTeX)
      abstract: entry.abstract as string | undefined,
      html: entry.html as string | undefined,
      pdf: entry.pdf as string | undefined,
      arxiv: entry.arxiv as string | undefined,
      code: entry.code as string | undefined,
      slides: entry.slides as string | undefined,
      poster: entry.poster as string | undefined,
      video: entry.video as string | undefined,
      supp: entry.supp as string | undefined,
      blog: entry.blog as string | undefined,
      website: entry.website as string | undefined,
      award: entry.award as string | undefined,
      selected: isSelected,
      preview: entry.preview as string | undefined,
      abbr: entry.abbr as string | undefined,
      note: entry.note as string | undefined,
      altmetric: entry.altmetric as string | number | undefined,
      dimensions: entry.dimensions as string | boolean | undefined,
      googleScholarId: entry['google-scholar-id'] as string | undefined,
    };

    // Generate BibTeX string for copying
    publication.bibtex = cite.format('bibtex', {
      entry: entry.id,
    });

    return publication;
  });
}

/**
 * Group publications by year
 */
export function groupPublicationsByYear(
  publications: Publication[],
  order: 'ascending' | 'descending' = 'descending'
) {
  const groups = new Map<number, Publication[]>();

  for (const pub of publications) {
    const existing = groups.get(pub.year) || [];
    existing.push(pub);
    groups.set(pub.year, existing);
  }

  const sortedYears = Array.from(groups.keys()).sort((a, b) =>
    order === 'descending' ? b - a : a - b
  );

  return sortedYears.map((year) => ({
    label: String(year),
    publications: groups.get(year) || [],
  }));
}

/**
 * Filter publications by selected flag
 */
export function getSelectedPublications(publications: Publication[]): Publication[] {
  return publications.filter((pub) => pub.selected);
}

/**
 * Search publications by query string
 */
export function searchPublications(publications: Publication[], query: string): Publication[] {
  const lowerQuery = query.toLowerCase();

  return publications.filter((pub) => {
    const searchableText = [
      pub.title,
      pub.abstract || '',
      pub.journal || '',
      pub.booktitle || '',
      ...pub.authors.map((a) => a.full),
      String(pub.year),
      pub.abbr || '',
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(lowerQuery);
  });
}
