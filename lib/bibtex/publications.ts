/**
 * Publications Loader
 * Loads and processes BibTeX files for the publications page
 */

import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';
import { getSelectedPublications, groupPublicationsByYear, parseBibtex } from './parser';
import type { CoAuthors, Publication, PublicationGroup } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const BIB_DIR = path.join(CONTENT_DIR, '_bibliography');
const DATA_DIR = path.join(CONTENT_DIR, '_data');

/**
 * Load coauthors data from YAML file
 */
export function loadCoauthors(): CoAuthors {
  const coauthorsPath = path.join(DATA_DIR, 'coauthors.yml');

  if (!fs.existsSync(coauthorsPath)) {
    return {};
  }

  const content = fs.readFileSync(coauthorsPath, 'utf-8');
  return (yaml.load(content) as CoAuthors) || {};
}

/**
 * Load all publications from BibTeX file
 */
export function loadPublications(filename: string = 'papers.bib'): Publication[] {
  const bibPath = path.join(BIB_DIR, filename);

  if (!fs.existsSync(bibPath)) {
    console.warn(`BibTeX file not found: ${bibPath}`);
    return [];
  }

  const bibContent = fs.readFileSync(bibPath, 'utf-8');
  const coauthors = loadCoauthors();
  const citations = loadCitations(); // Load citations

  const publications = parseBibtex(bibContent, coauthors);

  // Inject citation counts
  return publications.map((pub) => {
    if (pub.googleScholarId && citations[pub.googleScholarId]) {
      return {
        ...pub,
        citationCount: citations[pub.googleScholarId]?.citations,
      };
    }
    return pub;
  });
}

interface CitationMap {
  [key: string]:
    | {
        citations: number;
      }
    | undefined;
}

function loadCitations(): CitationMap {
  const citationsPath = path.join(DATA_DIR, 'citations.yml');
  if (!fs.existsSync(citationsPath)) return {};
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = yaml.load(fs.readFileSync(citationsPath, 'utf-8')) as any;
    return data?.papers || {};
  } catch {
    return {};
  }
}

/**
 * Get all publications grouped by year
 */
export function getAllPublications(filename: string = 'papers.bib'): PublicationGroup[] {
  const publications = loadPublications(filename);
  return groupPublicationsByYear(publications, 'descending');
}

/**
 * Get selected/highlighted publications
 */
export function getHighlightedPublications(filename: string = 'papers.bib'): Publication[] {
  const publications = loadPublications(filename);
  return getSelectedPublications(publications);
}

/**
 * Get a single publication by citation key
 */
export function getPublicationByKey(
  citationKey: string,
  filename: string = 'papers.bib'
): Publication | undefined {
  const publications = loadPublications(filename);
  return publications.find((pub) => pub.citationKey === citationKey);
}

/**
 * Get all citation keys (for static paths generation)
 */
export function getAllCitationKeys(filename: string = 'papers.bib'): string[] {
  const publications = loadPublications(filename);
  return publications.map((pub) => pub.citationKey);
}
