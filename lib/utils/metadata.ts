import { siteConfig } from '@/lib/config/site';
import {
    generateCanonicalURL,
    generateOpenGraphTags,
    generateRobotsMeta,
    generateTwitterCardTags,
    type PageMetadata,
} from '@/lib/utils/seo';
import type { Metadata } from 'next';

export interface MetaTagsProps extends PageMetadata {
    noindex?: boolean;
    nofollow?: boolean;
}

/**
 * Generate Next.js Metadata object
 * Use this in `page.tsx` files with `export const metadata`
 */
export function generateMetadata(props: MetaTagsProps): Metadata {
    const {
        title,
        description,
        image,
        url,
        type = 'website',
        publishedTime,
        modifiedTime,
        noindex = false,
        nofollow = false,
    } = props;

    const fullTitle = title.includes(siteConfig.title) ? title : `${title} | ${siteConfig.title}`;
    const canonical = url ? generateCanonicalURL(url) : siteConfig.url;

    const openGraph = generateOpenGraphTags({
        title: fullTitle,
        description,
        image,
        url: canonical,
        type,
        publishedTime,
        modifiedTime,
    });

    const twitter = generateTwitterCardTags({
        title: fullTitle,
        description,
        image,
    });

    return {
        title: fullTitle,
        description,
        robots: generateRobotsMeta({ index: !noindex, follow: !nofollow }),
        alternates: {
            canonical,
        },
        openGraph: {
            title: openGraph['og:title'],
            description: openGraph['og:description'],
            url: openGraph['og:url'],
            siteName: openGraph['og:site_name'],
            images: [
                {
                    url: openGraph['og:image'],
                },
            ],
            type: openGraph['og:type'] as 'website' | 'article',
            ...(publishedTime && { publishedTime }),
            ...(modifiedTime && { modifiedTime }),
        },
        twitter: {
            card: 'summary_large_image',
            title: twitter['twitter:title'],
            description: twitter['twitter:description'],
            images: [twitter['twitter:image']],
            ...(twitter['twitter:site'] && { site: twitter['twitter:site'] }),
            ...(twitter['twitter:creator'] && { creator: twitter['twitter:creator'] }),
        },
    };
}

/**
 * Generate blog post metadata
 */
export function generateBlogMetadata(post: {
    title: string;
    description: string;
    date: string;
    image?: string;
    slug: string;
}): Metadata {
    return generateMetadata({
        title: post.title,
        description: post.description,
        url: `/blog/${post.slug}`,
        type: 'article',
        publishedTime: post.date,
        image: post.image,
    });
}

/**
 * Generate project metadata
 */
export function generateProjectMetadata(project: {
    title: string;
    description: string;
    image?: string;
    slug: string;
}): Metadata {
    return generateMetadata({
        title: project.title,
        description: project.description,
        url: `/projects/${project.slug}`,
        image: project.image,
    });
}
