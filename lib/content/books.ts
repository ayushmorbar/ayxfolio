/**
 * Books Content Loader
 * Utilities for loading book data from MDX files
 */

import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const BOOKS_DIR = path.join(process.cwd(), 'content', '_books');

export interface BookFrontmatter {
  title: string;
  author?: string;
  image?: string;
  year?: string;
  publisher?: string;
  isbn?: string;
  rating?: number;
  review?: string;
}

export interface Book {
  slug: string;
  frontmatter: BookFrontmatter;
  content: string;
}

/**
 * Get all book slugs for static generation
 */
export function getAllBookSlugs(): string[] {
  if (!fs.existsSync(BOOKS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BOOKS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => file.replace(/\.(mdx?|md)$/, ''));
}

/**
 * Get all books
 */
export function getAllBooks(): Book[] {
  if (!fs.existsSync(BOOKS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BOOKS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

  return files.map((file) => {
    const filePath = path.join(BOOKS_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = matter(content);

    const slug = file.replace(/\.(mdx?|md)$/, '');

    return {
      slug,
      frontmatter: data as BookFrontmatter,
      content: body,
    };
  });
}

/**
 * Get a single book by slug
 */
export function getBookBySlug(slug: string): Book | undefined {
  const books = getAllBooks();
  return books.find((book) => book.slug === slug);
}
