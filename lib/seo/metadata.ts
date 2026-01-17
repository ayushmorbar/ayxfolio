/**
 * SEO utilities for generating metadata
 */

import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

interface PageSEOProps {
  title: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
  tags?: string[];
}

/**
 * Generate metadata for a page
 */
export function generatePageMetadata({
  title,
  description = siteConfig.description,
  image,
  noIndex = false,
  type = 'website',
  publishedTime,
  authors,
  tags,
}: PageSEOProps): Metadata {
  const ogImage = image || '/img/og-image.png';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type,
      url: siteConfig.url,
      siteName: siteConfig.title,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === 'article' && {
        publishedTime,
        authors: authors || [`${siteConfig.firstName} ${siteConfig.lastName}`],
        tags,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/**
 * Generate structured data for a page (JSON-LD)
 */
export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${siteConfig.firstName} ${siteConfig.lastName}`,
    url: siteConfig.url,
    sameAs: [
      siteConfig.socials.github && `https://github.com/${siteConfig.socials.github}`,
      siteConfig.socials.linkedin && `https://linkedin.com/in/${siteConfig.socials.linkedin}`,
      siteConfig.socials.twitter && `https://twitter.com/${siteConfig.socials.twitter}`,
      siteConfig.socials.scholar &&
        `https://scholar.google.com/citations?user=${siteConfig.socials.scholar}`,
      siteConfig.socials.orcid && `https://orcid.org/${siteConfig.socials.orcid}`,
    ].filter(Boolean),
  };
}

/**
 * Generate structured data for a blog post (JSON-LD)
 */
export function generateArticleSchema({
  title,
  description,
  datePublished,
  dateModified,
  url,
  image,
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: image || `${siteConfig.url}/img/og-image.png`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: `${siteConfig.firstName} ${siteConfig.lastName}`,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Person',
      name: `${siteConfig.firstName} ${siteConfig.lastName}`,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}
