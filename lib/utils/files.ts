/**
 * File System Utilities
 * Equivalent to Jekyll file-exists.rb plugin
 * Server-side only - use in getStaticProps/getServerSideProps
 */

import fs from 'fs';
import path from 'path';

/**
 * Check if a file exists in the public directory
 * Equivalent to Jekyll's file_exists tag
 *
 * @param filePath Path relative to public directory
 * @returns boolean
 *
 * @example
 * fileExists('/img/prof_pic.jpg') // true or false
 */
export function fileExists(filePath: string): boolean {
  const publicDir = path.join(process.cwd(), 'public');
  const fullPath = path.join(publicDir, filePath);
  return fs.existsSync(fullPath);
}

/**
 * Get file stats if exists
 */
export function getFileInfo(filePath: string): { exists: boolean; size?: number; modified?: Date } {
  const publicDir = path.join(process.cwd(), 'public');
  const fullPath = path.join(publicDir, filePath);

  if (!fs.existsSync(fullPath)) {
    return { exists: false };
  }

  const stats = fs.statSync(fullPath);
  return {
    exists: true,
    size: stats.size,
    modified: stats.mtime,
  };
}

/**
 * List files in a directory
 */
export function listDirectory(dirPath: string): string[] {
  const publicDir = path.join(process.cwd(), 'public');
  const fullPath = path.join(publicDir, dirPath);

  if (!fs.existsSync(fullPath)) {
    return [];
  }

  return fs.readdirSync(fullPath);
}
