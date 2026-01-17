// Types (safe for client and server)
export type {
  Author,
  CoAuthor,
  CoAuthors,
  Publication,
  PublicationGroup,
  Venue,
  Venues,
} from './types';

// Parser functions (safe for client - no fs dependency)
export {
  getSelectedPublications,
  groupPublicationsByYear,
  parseBibtex,
  searchPublications,
} from './parser';

// NOTE: publications.ts and its exports are NOT included here
// because they use the 'fs' module which is not available in the browser.
// Import from './publications' directly in server components.
