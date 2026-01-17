/**
 * Projects Content Loader
 * Utilities for loading project data from MDX files
 */

import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const PROJECTS_DIR = path.join(process.cwd(), 'content', '_projects');

export interface ProjectFrontmatter {
  title: string;
  description?: string;
  img?: string;
  img_alt?: string;
  importance?: number;
  category?: string;
  redirect?: string;
  github?: string;
  page_url?: string;
}

export interface Project {
  slug: string;
  frontmatter: ProjectFrontmatter;
  content: string;
}

/**
 * Get all project slugs for static generation
 */
export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => file.replace(/\.(mdx?|md)$/, ''));
}

/**
 * Get all projects sorted by importance
 */
export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

  const projects = files.map((file) => {
    const filePath = path.join(PROJECTS_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = matter(content);

    const slug = file.replace(/\.(mdx?|md)$/, '');

    return {
      slug,
      frontmatter: data as ProjectFrontmatter,
      content: body,
    };
  });

  // Sort by importance (lower number = higher priority)
  return projects.sort((a, b) => {
    const aImp = a.frontmatter.importance ?? 999;
    const bImp = b.frontmatter.importance ?? 999;
    return aImp - bImp;
  });
}

/**
 * Get a single project by slug
 */
export function getProjectBySlug(slug: string): Project | undefined {
  const projects = getAllProjects();
  return projects.find((project) => project.slug === slug);
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): Project[] {
  return getAllProjects().filter((project) => project.frontmatter.category === category);
}

/**
 * Get all unique project categories
 */
export function getAllProjectCategories(): string[] {
  const projects = getAllProjects();
  const categories = new Set<string>();
  projects.forEach((project) => {
    if (project.frontmatter.category) {
      categories.add(project.frontmatter.category);
    }
  });
  return Array.from(categories).sort();
}

/**
 * Get projects grouped by category
 */
export function getProjectsGroupedByCategory(): Record<string, Project[]> {
  const projects = getAllProjects();
  const grouped: Record<string, Project[]> = {};

  projects.forEach((project) => {
    const category = project.frontmatter.category || 'Other';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(project);
  });

  return grouped;
}
