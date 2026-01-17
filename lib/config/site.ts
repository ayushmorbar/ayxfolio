/**
 * Site Configuration
 * Central configuration for the Ayxfolio portfolio
 */

export interface SocialLinks {
  email?: string;
  github?: string;
  twitter?: string;
  linkedin?: string;
  scholar?: string;
  orcid?: string;
  researchgate?: string;
  semanticscholar?: string;
  inspirehep?: string;
  wechat?: string;
  discord?: string;
  medium?: string;
  kaggle?: string;
  spotify?: string;
  soundcloud?: string;
  youtube?: string;
  rss?: boolean;
}

export interface PublicationBadges {
  altmetric: boolean;
  dimensions: boolean;
  googleScholar: boolean;
  inspirehep: boolean;
}

export interface SiteFeatures {
  darkMode: boolean;
  search: boolean;
  progressBar: boolean;
  imageZoom: boolean;
  math: boolean;
  masonry: boolean;
  tooltips: boolean;
  backToTop: boolean;
  navbarSocial: boolean;
  projectCategories: boolean;
  videoEmbedding: boolean;
  comments: 'giscus' | 'disqus' | false;
}

export interface BlogSettings {
  name: string;
  description: string;
  postsPerPage: number;
  enableRelatedPosts: boolean;
  maxRelatedPosts: number;
}

export interface PublicationSettings {
  enableBadges: PublicationBadges;
  enableThumbnails: boolean;
  maxAuthorLimit: number;
  moreAuthorsAnimationDelay: number;
  selfName: {
    first: string[];
    last: string[];
  };
  citationStyle: string;
  groupBy: 'year' | 'type' | 'none';
  groupOrder: 'ascending' | 'descending';
}

export interface NewsSettings {
  enabled: boolean;
  scrollable: boolean;
  limit: number;
}

export interface LatestPostsSettings {
  enabled: boolean;
  scrollable: boolean;
  limit: number;
}

export interface NewsletterSettings {
  enabled: boolean;
  provider: 'mailchimp' | 'buttondown' | 'convertkit' | 'custom';
  action: string; // Form action URL
  placeholder?: string;
  buttonText?: string;
}

export interface GiscusConfig {
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: 'pathname' | 'url' | 'title' | 'og:title';
  strict: boolean;
  reactionsEnabled: boolean;
  inputPosition: 'bottom' | 'top';
  theme: {
    light: string;
    dark: string;
  };
  emitMetadata: boolean;
  lang: string;
}

export interface SiteConfig {
  // Basic Info
  title: string;
  firstName: string;
  middleName: string;
  lastName: string;
  description: string;
  keywords: string[];
  url: string;
  baseUrl: string;
  lang: string;
  icon: string;

  // Features
  features: SiteFeatures;

  // Social Links
  socials: SocialLinks;

  // Blog
  blog: BlogSettings;

  // Publications
  publications: PublicationSettings;

  // Homepage sections
  announcements: NewsSettings;
  latestPosts: LatestPostsSettings;

  // Newsletter
  newsletter?: NewsletterSettings;

  // Comments
  giscus?: GiscusConfig;
  giscus_repo?: boolean; // Legacy flag or helper if needed, but config object is better

  // Analytics
  google_analytics?: string; // ID like 'G-XXXXXXXXXX'

  // Theme
  maxWidth: string;
  navbarFixed: boolean;
  footerFixed: boolean;

  // Contact
  contactNote?: string;
}

export const siteConfig: SiteConfig = {
  // Basic Info
  title: 'Ayxfolio',
  firstName: 'Your',
  middleName: 'R.',
  lastName: 'Name',
  description: 'Academic portfolio by Ayush Morbar, based on al-folio',
  keywords: ['portfolio', 'academic', 'research', 'publications'],
  url: 'https://ayxfolio.vercel.app',
  baseUrl: '',
  lang: 'en',
  icon: '⚛️',

  // Features
  features: {
    darkMode: true,
    search: true,
    progressBar: true,
    imageZoom: true,
    math: true,
    masonry: true,
    tooltips: false,
    backToTop: true,
    navbarSocial: false,
    projectCategories: true,
    videoEmbedding: false,
    comments: 'giscus',
  },

  // Social Links
  socials: {
    email: 'ayush@example.com',
    github: 'ayushmorbar',
    twitter: undefined,
    linkedin: undefined,
    scholar: undefined,
    orcid: undefined,
    rss: true,
  },

  // Blog
  blog: {
    name: 'Ayxfolio Blog',
    description: 'Thoughts and writings',
    postsPerPage: 10,
    enableRelatedPosts: true,
    maxRelatedPosts: 5,
  },

  // Publications
  publications: {
    enableBadges: {
      altmetric: true,
      dimensions: true,
      googleScholar: true,
      inspirehep: false,
    },
    enableThumbnails: true,
    maxAuthorLimit: 3,
    moreAuthorsAnimationDelay: 10,
    selfName: {
      first: ['Ayush', 'A.'],
      last: ['Morbar'],
    },
    citationStyle: 'apa',
    groupBy: 'year',
    groupOrder: 'descending',
  },

  // Homepage sections
  announcements: {
    enabled: true,
    scrollable: true,
    limit: 5,
  },
  latestPosts: {
    enabled: true,
    scrollable: true,
    limit: 3,
  },

  // Newsletter
  newsletter: {
    enabled: false,
    provider: 'mailchimp',
    action: '#', // Replace with your Mailchimp form action
    placeholder: 'Your email address',
    buttonText: 'Subscribe',
  },

  // Comments (Giscus)
  // Configure via environment variables or directly here
  giscus: {
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO || '',
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID || '',
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || 'Comments',
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '',
    mapping: 'title',
    strict: true,
    reactionsEnabled: true,
    inputPosition: 'bottom',
    theme: {
      light: 'light',
      dark: 'dark_dimmed',
    },
    emitMetadata: false,
    lang: 'en',
  },

  // Theme
  maxWidth: '930px',
  navbarFixed: true,
  footerFixed: true,

  // Contact
  contactNote: 'You can reach me at the email above.',
};

/**
 * Get full name based on site configuration
 */
export function getFullName(): string {
  const parts = [siteConfig.firstName, siteConfig.middleName, siteConfig.lastName].filter(Boolean);
  return parts.join(' ');
}

/**
 * Get display name (title or full name)
 */
export function getDisplayName(): string {
  if (siteConfig.title === 'blank') {
    return getFullName();
  }
  return siteConfig.title;
}
