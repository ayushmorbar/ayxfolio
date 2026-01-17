/**
 * Blog Content Loader
 * Utilities for loading and parsing blog posts from MDX files
 */

import { parseLiquid } from '@/lib/utils/liquid-parser';
import { calculateReadingTime } from '@/lib/utils/reading-time';
import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const POSTS_DIR = path.join(process.cwd(), 'content', '_posts');

export interface PostFrontmatter {
  title: string;
  date: string;
  description?: string;
  categories?: string[];
  tags?: string[];
  featured?: boolean;
  giscus_comments?: boolean;
  related_posts?: boolean;
  toc?:
    | {
        beginning?: boolean;
        sidebar?: 'left' | 'right';
      }
    | { name: string; subsections?: { name: string }[] }[];
  thumbnail?: string;
  images?: { src: string; alt?: string }[];
  bibliography?: string;
  layout?: string;
  authors?: (
    | { name?: string; url?: string; affiliations?: { name?: string; url?: string } }
    | string
  )[];
  _styles?: string;
  tikzjax?: boolean;
  typograms?: boolean;
  redirect?: string;
  external_source?: string;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  excerpt?: string;
  readingTime: number;
}

/**
 * Get all post slugs for static generation
 */
export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => {
      // al-folio uses YYYY-MM-DD-slug.md format
      const filename = file.replace(/\.(mdx?|md)$/, '');
      // Extract slug without date prefix
      const parts = filename.split('-');
      if (parts.length >= 4) {
        // Format: YYYY-MM-DD-slug
        return parts.slice(3).join('-');
      }
      return filename;
    });
}

/**
 * Get all posts sorted by date
 */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

  const posts = files.map((file) => {
    const filePath = path.join(POSTS_DIR, file);
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    // Parse Liquid tags to Markdown/HTML before processing
    const content = parseLiquid(rawContent);
    const { data, content: body } = matter(content);

    const filename = file.replace(/\.(mdx?|md)$/, '');
    const parts = filename.split('-');
    const slug = parts.length >= 4 ? parts.slice(3).join('-') : filename;

    // Extract date from filename
    const date =
      parts.length >= 3
        ? `${parts[0]}-${parts[1]}-${parts[2]}`
        : data.date || new Date().toISOString().split('T')[0];

    // Create excerpt from first paragraph
    const excerpt = body
      .split('\n\n')[0]
      ?.replace(/[#*_`]/g, '')
      .slice(0, 200);

    // Normalize tags and categories to arrays (they might be strings in some posts)
    const rawTags = data.tags;
    const rawCategories = data.categories;
    const normalizedTags = Array.isArray(rawTags) ? rawTags : rawTags ? [rawTags] : undefined;
    const normalizedCategories = Array.isArray(rawCategories)
      ? rawCategories
      : rawCategories
        ? [rawCategories]
        : undefined;

    // Calculate reading time
    const readingTime = calculateReadingTime(body);

    return {
      slug,
      frontmatter: {
        ...data,
        date,
        tags: normalizedTags,
        categories: normalizedCategories,
      } as PostFrontmatter,
      content: body,
      excerpt: excerpt ? `${excerpt}...` : undefined,
      readingTime,
    };
  });

  // Sort by date descending
  return posts.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

/**
 * Get a single post by slug
 */
export function getPostBySlug(slug: string): Post | undefined {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug);
}

/**
 * Get posts by tag
 */
export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter(
    (post) =>
      post.frontmatter.tags?.map((t) => t.toLowerCase()).includes(tag.toLowerCase()) ||
      post.frontmatter.tags?.includes(tag)
  );
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter(
    (post) =>
      post.frontmatter.categories?.map((c) => c.toLowerCase()).includes(category.toLowerCase()) ||
      post.frontmatter.categories?.includes(category)
  );
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tags = new Set<string>();
  posts.forEach((post) => {
    post.frontmatter.tags?.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const posts = getAllPosts();
  const categories = new Set<string>();
  posts.forEach((post) => {
    post.frontmatter.categories?.forEach((cat) => categories.add(cat));
  });
  return Array.from(categories).sort();
}

/**
 * Get all unique years
 */
export function getAllYears(): string[] {
  const posts = getAllPosts();
  const years = new Set<string>();
  posts.forEach((post) => {
    const year = new Date(post.frontmatter.date).getFullYear().toString();
    years.add(year);
  });
  return Array.from(years).sort((a, b) => b.localeCompare(a));
}

/**
 * Get posts grouped by year (for archive listing)
 */
export function getPostsGroupedByYear(): Record<string, Post[]> {
  const posts = getAllPosts();
  const byYear: Record<string, Post[]> = {};

  posts.forEach((post) => {
    const year = new Date(post.frontmatter.date).getFullYear().toString();
    if (!byYear[year]) {
      byYear[year] = [];
    }
    byYear[year].push(post);
  });

  return byYear;
}

/**
 * Get posts for a specific year
 */
export function getPostsByYear(year: string): Post[] {
  const posts = getAllPosts();
  return posts.filter((post) => {
    const postYear = new Date(post.frontmatter.date).getFullYear().toString();
    return postYear === year;
  });
}

/**
 * Get latest posts (for homepage)
 */
export function getLatestPosts(count: number = 5): Post[] {
  return getAllPosts().slice(0, count);
}

/**
 * Get related posts based on tags and categories
 */
export function getRelatedPosts(currentSlug: string, count: number = 3): Post[] {
  const currentPost = getPostBySlug(currentSlug);
  if (!currentPost) return [];

  const allPosts = getAllPosts().filter((post) => post.slug !== currentSlug);

  const scoredPosts = allPosts.map((post) => {
    let score = 0;

    // Check shared tags
    if (currentPost.frontmatter.tags && post.frontmatter.tags) {
      const sharedTags = currentPost.frontmatter.tags.filter((tag) =>
        post.frontmatter.tags?.includes(tag)
      );
      score += sharedTags.length * 2;
    }

    // Check shared categories
    if (currentPost.frontmatter.categories && post.frontmatter.categories) {
      const sharedCategories = currentPost.frontmatter.categories.filter((cat) =>
        post.frontmatter.categories?.includes(cat)
      );
      score += sharedCategories.length;
    }

    return { post, score };
  });

  // Filter posts with score > 0 and sort by score descending
  const related = scoredPosts
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.post);

  // Filter out duplicates if any (shouldn't be, but good practice)
  const uniqueRelated = Array.from(new Set(related));

  // Fill with latest posts if not enough related
  if (uniqueRelated.length < count) {
    const remaining = count - uniqueRelated.length;
    const additional = allPosts.filter((post) => !uniqueRelated.includes(post)).slice(0, remaining);
    return [...uniqueRelated, ...additional];
  }

  return uniqueRelated.slice(0, count);
}
