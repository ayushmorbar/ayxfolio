/**
 * Content loading utilities
 * For loading MDX content and YAML data files
 */

import fs from 'fs';
import matter from 'gray-matter';
import yaml from 'js-yaml';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content');

/**
 * Read and parse a YAML file
 */
export function loadYamlFile<T>(relativePath: string): T {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return yaml.load(content) as T;
}

/**
 * Read and parse a Markdown/MDX file with frontmatter
 */
export function loadMarkdownFile<T extends Record<string, unknown>>(
  relativePath: string
): { data: T; content: string } {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  const fileContents = fs.readFileSync(fullPath, 'utf-8');
  const { data, content } = matter(fileContents);
  return { data: data as T, content };
}

/**
 * Get all files in a directory with a specific extension
 */
export function getFilesInDirectory(directory: string, extension: string = '.mdx'): string[] {
  const dirPath = path.join(CONTENT_DIR, directory);

  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(extension))
    .map((file) => path.join(directory, file));
}

/**
 * Get all MDX files recursively in a directory
 */
export function getAllMdxFiles(directory: string): string[] {
  const dirPath = path.join(CONTENT_DIR, directory);

  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const files: string[] = [];

  function walk(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relativePath = path.relative(CONTENT_DIR, fullPath);

      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
        files.push(relativePath);
      }
    }
  }

  walk(dirPath);
  return files;
}

/**
 * Check if a file exists in the content directory
 */
export function contentFileExists(relativePath: string): boolean {
  const fullPath = path.join(CONTENT_DIR, relativePath);
  return fs.existsSync(fullPath);
}
