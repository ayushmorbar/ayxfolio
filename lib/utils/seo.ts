/**
 * SEO Utilities
 * Helper functions for generating meta tags, structured data, and SEO metadata
 */

import { siteConfig } from '@/lib/config/site';

export interface PageMetadata {
    title: string;
    description: string;
    image?: string;
    url?: string;
    type?: 'website' | 'article' | 'profile';
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    tags?: string[];
}

/**
 * Generate OpenGraph meta tags
 */
export function generateOpenGraphTags(metadata: PageMetadata) {
    const baseUrl = siteConfig.url;
    const defaultImage = `${baseUrl}/assets/img/prof_pic.jpg`;

    return {
        'og:title': metadata.title,
        'og:description': metadata.description,
        'og:image': metadata.image ? `${baseUrl}${metadata.image}` : defaultImage,
        'og:url': metadata.url || baseUrl,
        'og:type': metadata.type || 'website',
        'og:site_name': siteConfig.title,
        ...(metadata.publishedTime && { 'article:published_time': metadata.publishedTime }),
        ...(metadata.modifiedTime && { 'article:modified_time': metadata.modifiedTime }),
        ...(metadata.author && { 'article:author': metadata.author }),
        ...(metadata.tags && { 'article:tag': metadata.tags }),
    };
}

/**
 * Generate Twitter Card meta tags
 */
export function generateTwitterCardTags(metadata: PageMetadata) {
    const baseUrl = siteConfig.url;
    const defaultImage = `${baseUrl}/assets/img/prof_pic.jpg`;

    return {
        'twitter:card': 'summary_large_image',
        'twitter:title': metadata.title,
        'twitter:description': metadata.description,
        'twitter:image': metadata.image ? `${baseUrl}${metadata.image}` : defaultImage,
        ...(siteConfig.socials.twitter && { 'twitter:site': `@${siteConfig.socials.twitter}` }),
        ...(siteConfig.socials.twitter && { 'twitter:creator': `@${siteConfig.socials.twitter}` }),
    };
}

/**
 * Generate JSON-LD structured data for a person (author/researcher)
 */
export function generatePersonJSONLD() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: `${siteConfig.firstName} ${siteConfig.lastName}`,
        url: siteConfig.url,
        image: `${siteConfig.url}/assets/img/prof_pic.jpg`,
        ...(siteConfig.description && { description: siteConfig.description }),
        ...(siteConfig.socials.email && { email: siteConfig.socials.email }),
        ...(siteConfig.socials.github && {
            sameAs: [
                `https://github.com/${siteConfig.socials.github}`,
                ...(siteConfig.socials.linkedin ? [`https://linkedin.com/in/${siteConfig.socials.linkedin}`] : []),
                ...(siteConfig.socials.twitter ? [`https://twitter.com/${siteConfig.socials.twitter}`] : []),
                ...(siteConfig.socials.scholar
                    ? [`https://scholar.google.com/citations?user=${siteConfig.socials.scholar}`]
                    : []),
            ],
        }),
    };
}

/**
 * Generate JSON-LD structured data for a blog post
 */
export function generateArticleJSONLD(metadata: PageMetadata & { publishedTime: string }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: metadata.title,
        description: metadata.description,
        image: metadata.image ? `${siteConfig.url}${metadata.image}` : undefined,
        datePublished: metadata.publishedTime,
        dateModified: metadata.modifiedTime || metadata.publishedTime,
        author: {
            '@type': 'Person',
            name: `${siteConfig.firstName} ${siteConfig.lastName}`,
            url: siteConfig.url,
        },
        publisher: {
            '@type': 'Organization',
            name: siteConfig.title,
            logo: {
                '@type': 'ImageObject',
                url: `${siteConfig.url}/assets/img/prof_pic.jpg`,
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': metadata.url || siteConfig.url,
        },
    };
}

/**
 * Generate JSON-LD structured data for a scholarly article
 */
export function generateScholarlyArticleJSONLD(publication: {
    title: string;
    abstract?: string;
    authors: string[];
    publishedDate?: string;
    journal?: string;
    doi?: string;
    url?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'ScholarlyArticle',
        headline: publication.title,
        ...(publication.abstract && { abstract: publication.abstract }),
        author: publication.authors.map((author) => ({
            '@type': 'Person',
            name: author,
        })),
        ...(publication.publishedDate && { datePublished: publication.publishedDate }),
        ...(publication.journal && { publisher: publication.journal }),
        ...(publication.doi && { identifier: `https://doi.org/${publication.doi}` }),
        ...(publication.url && { url: publication.url }),
    };
}

/**
 * Generate canonical URL
 */
export function generateCanonicalURL(path: string): string {
    const baseUrl = siteConfig.url.replace(/\/$/, '');
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${baseUrl}${cleanPath}`;
}

/**
 * Generate robots meta tag
 */
export function generateRobotsMeta(options?: { index?: boolean; follow?: boolean }): string {
    const index = options?.index !== false ? 'index' : 'noindex';
    const follow = options?.follow !== false ? 'follow' : 'nofollow';
    return `${index}, ${follow}`;
}
