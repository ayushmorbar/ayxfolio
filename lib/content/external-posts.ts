/**
 * External Posts Loader
 * Equivalent to Jekyll external-posts.rb plugin
 *
 * Fetches posts from external RSS feeds and URLs
 * Can be run as a build script or API route
 */

import Parser from 'rss-parser';
import type { PostFrontmatter } from './blog';

interface ExternalSource {
  name: string;
  rss_url?: string;
  posts?: Array<{
    url: string;
    published_date: string;
  }>;
  categories?: string[];
  tags?: string[];
}

interface ExternalPost {
  title: string;
  date: string;
  description: string;
  content: string;
  redirect: string;
  external_source: string;
  categories: string[];
  tags: string[];
}

const parser = new Parser();

/**
 * Fetch posts from an RSS feed
 */
async function fetchFromRss(source: ExternalSource): Promise<ExternalPost[]> {
  if (!source.rss_url) return [];

  try {
    const feed = await parser.parseURL(source.rss_url);

    return feed.items.map((item) => ({
      title: item.title ?? 'Untitled',
      date: item.pubDate ?? new Date().toISOString(),
      description: item.contentSnippet ?? item.content ?? '',
      content: item.content ?? item.contentSnippet ?? '',
      redirect: item.link ?? '',
      external_source: source.name,
      categories: source.categories ?? [],
      tags: source.tags ?? [],
    }));
  } catch (error) {
    console.error(`Error fetching RSS from ${source.rss_url}:`, error);
    return [];
  }
}

/**
 * Fetch content from a specific URL
 */
async function fetchFromUrl(url: string, source: ExternalSource): Promise<ExternalPost | null> {
  try {
    const response = await fetch(url);
    const html = await response.text();

    // Extract title from HTML
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch?.[1]?.trim() ?? 'Untitled';

    // Extract description from meta tags
    const descMatch = html.match(
      /<meta\s+(?:name|property)=["'](?:description|og:description)["']\s+content=["']([^"']+)["']/i
    );
    const description = descMatch?.[1] ?? '';

    return {
      title,
      date: new Date().toISOString(),
      description,
      content: '',
      redirect: url,
      external_source: source.name,
      categories: source.categories ?? [],
      tags: source.tags ?? [],
    };
  } catch (error) {
    console.error(`Error fetching URL ${url}:`, error);
    return null;
  }
}

/**
 * Fetch all external posts from configured sources
 *
 * @param sources Array of external source configurations
 * @returns Array of external posts
 */
export async function fetchExternalPosts(sources: ExternalSource[]): Promise<ExternalPost[]> {
  const allPosts: ExternalPost[] = [];

  for (const source of sources) {
    console.log(`Fetching external posts from ${source.name}...`);

    if (source.rss_url) {
      const posts = await fetchFromRss(source);
      allPosts.push(...posts);
    }

    if (source.posts) {
      for (const post of source.posts) {
        const fetched = await fetchFromUrl(post.url, source);
        if (fetched) {
          fetched.date = post.published_date;
          allPosts.push(fetched);
        }
      }
    }
  }

  return allPosts;
}

/**
 * Convert external posts to internal post format
 */
export function convertToInternalFormat(posts: ExternalPost[]): Array<{
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
}> {
  return posts.map((post) => {
    // Generate slug from title
    const slug = post.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .trim();

    return {
      slug,
      frontmatter: {
        title: post.title,
        date: post.date,
        description: post.description,
        categories: post.categories,
        tags: post.tags,
        redirect: post.redirect,
        external_source: post.external_source,
      },
      content: post.content,
    };
  });
}
