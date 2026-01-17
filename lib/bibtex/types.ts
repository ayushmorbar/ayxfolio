/**
 * BibTeX Types
 * Type definitions for publications and bibliography data
 */

export interface Author {
  /** First name(s) */
  first: string;
  /** Last name(s) */
  last: string;
  /** Full formatted name */
  full: string;
  /** URL to author's page (from coauthors.yml) */
  url?: string;
  /** Whether this is the site owner (self) */
  isSelf?: boolean;
}

export interface Publication {
  /** Citation key (e.g., "einstein1935") */
  citationKey: string;
  /** Entry type (article, inproceedings, book, etc.) */
  entryType: string;

  // Required fields
  /** Publication title */
  title: string;
  /** List of authors */
  authors: Author[];
  /** Publication year */
  year: number;

  // Optional standard BibTeX fields
  /** Journal name */
  journal?: string;
  /** Conference/booktitle */
  booktitle?: string;
  /** Volume number */
  volume?: string;
  /** Issue/number */
  number?: string;
  /** Page range */
  pages?: string;
  /** DOI */
  doi?: string;
  /** Publisher */
  publisher?: string;
  /** Publication month */
  month?: string;

  // Custom al-folio fields
  /** Abstract text */
  abstract?: string;
  /** URL to HTML version */
  html?: string;
  /** URL to PDF */
  pdf?: string;
  /** URL to preprint (arXiv etc.) */
  arxiv?: string;
  /** URL to code repository */
  code?: string;
  /** URL to slides */
  slides?: string;
  /** URL to poster */
  poster?: string;
  /** URL to video */
  video?: string;
  /** URL to supplementary material */
  supp?: string;
  /** URL to blog post */
  blog?: string;
  /** URL to website */
  website?: string;
  /** Award received (e.g., "Best Paper") */
  award?: string;
  /** Whether this is a selected/highlighted publication */
  selected?: boolean;
  /** Preview image path */
  preview?: string;
  /** Venue abbreviation (e.g., "NeurIPS") */
  abbr?: string;
  /** Additional notes */
  note?: string;
  /** BibTeX entry for copying */
  bibtex?: string;
  /** Altmetric ID */
  altmetric?: string | number;
  /** Dimensions badge ID */
  dimensions?: string | boolean;
  /** Google Scholar citation count */
  googleScholarId?: string;
  citationCount?: number;
}

export interface PublicationGroup {
  /** Group label (year or category) */
  label: string;
  /** Publications in this group */
  publications: Publication[];
}

export interface CoAuthor {
  /** First name(s) to match */
  firstname: string[];
  /** Last name(s) to match */
  lastname: string[];
  /** URL to author's page */
  url: string;
}

export type CoAuthors = Record<string, CoAuthor>;

export interface Venue {
  /** Venue abbreviation */
  abbr: string;
  /** Full venue name */
  name?: string;
  /** URL to venue */
  url?: string;
}

export type Venues = Record<string, Venue>;
