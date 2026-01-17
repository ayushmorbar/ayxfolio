/**
 * External URLs and CDN Links
 * Centralized location for all external service URLs
 */

export const CDN_URLS = {
    // Code visualization
    PSEUDOCODE_CSS: 'https://cdn.jsdelivr.net/npm/pseudocode@latest/build/pseudocode.min.css',
    PSEUDOCODE_JS: 'https://cdn.jsdelivr.net/npm/pseudocode@latest/build/pseudocode.min.js',
    TIKZJAX: 'https://tikzjax.com/v1/tikzjax.js',

    // Comments
    GISCUS_SCRIPT: 'https://giscus.app/client.js',
    GISCUS_ORIGIN: 'https://giscus.app',
} as const;

export const API_URLS = {
    // GitHub
    GITHUB_API: 'https://api.github.com',
    GITHUB_REPOS: (repo: string) => `https://api.github.com/repos/${repo}`,
    GITHUB_USER: (username: string) => `https://api.github.com/users/${username}`,
    GITHUB_PROFILE: (username: string) => `https://github.com/${username}`,
    GITHUB_TROPHIES: 'https://github-profile-trophy.vercel.app',

    // Books
    OPEN_LIBRARY_COVER_OLID: (olid: string) =>
        `https://covers.openlibrary.org/b/olid/${olid}-L.jpg?default=false`,
    OPEN_LIBRARY_COVER_ISBN: (isbn: string) =>
        `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`,

    // Academic
    ARXIV: (id: string) => `https://arxiv.org/abs/${id}`,
    DOI: (doi: string) => `https://doi.org/${doi}`,
    GOOGLE_SCHOLAR_CITATION: (userId: string, citationId: string) =>
        `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=${userId}&citation_for_view=${userId}:${citationId}`,
    GOOGLE_SCHOLAR_PROFILE: (userId: string) =>
        `https://scholar.google.com/citations?user=${userId}`,
    GOOGLE_SCHOLAR_BADGE: (count: number) =>
        `https://img.shields.io/badge/scholar-${count}-4285F4?logo=googlescholar&labelColor=beige`,

    // Social
    LINKEDIN: (username: string) => `https://linkedin.com/in/${username}`,
    TWITTER: (username: string) => `https://twitter.com/${username}`,

    // Maps
    OPENSTREETMAP_TILE: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
} as const;

export const EXTERNAL_LINKS = {
    // Attribution
    NEXTJS: 'https://nextjs.org',
    AL_FOLIO: 'https://github.com/alshedivat/al-folio',

    // Icon sources (for documentation)
    FONT_AWESOME: 'https://fontawesome.com/',
    ACADEMICONS: 'https://jpswalsh.github.io/academicons/',
} as const;
