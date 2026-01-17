/**
 * News Content Loader
 * Utilities for loading news/announcements from markdown files
 */

import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const NEWS_DIR = path.join(process.cwd(), 'content', '_news');

export interface NewsFrontmatter {
  date: string;
  inline?: boolean;
}

export interface NewsItem {
  slug: string;
  frontmatter: NewsFrontmatter;
  content: string;
}

/**
 * Get all news items sorted by date
 */
export function getAllNews(): NewsItem[] {
  if (!fs.existsSync(NEWS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(NEWS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

  const news = files.map((file) => {
    const filePath = path.join(NEWS_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = matter(content);

    const slug = file.replace(/\.(mdx?|md)$/, '');

    return {
      slug,
      frontmatter: data as NewsFrontmatter,
      content: body.trim(),
    };
  });

  // Sort by date descending
  return news.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

/**
 * Get latest news items (for homepage)
 */
export function getLatestNews(count: number = 5): NewsItem[] {
  return getAllNews().slice(0, count);
}

/**
 * Get a single news item by slug
 */
export function getNewsBySlug(slug: string): NewsItem | undefined {
  const allNews = getAllNews();
  return allNews.find((item) => item.slug === slug);
}
