/**
 * CV Content Loader
 * Utilities for loading CV data from YAML file
 */

import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';

export interface CVEntry {
  title?: string;
  institution?: string;
  year?: string;
  description?: string | string[];
  items?: string[];
  name?: string;
  value?: string;
  link?: string;
  links?: Array<{ name?: string; link: string }>;
}

export interface CVSection {
  title: string;
  type: 'list' | 'time_table' | 'map' | 'nested_list' | 'list_groups';
  contents: (CVEntry | string)[];
}

export type CVData = CVSection[];

const CV_PATH = path.join(process.cwd(), 'content', '_data', 'cv.yml');
const RESUME_PATH = path.join(process.cwd(), 'content', '_data', 'resume.json');

import { JsonResume, parseJsonResume } from './resume';

/**
 * Load CV data from YAML file or JSON Resume
 */
export function loadCV(): CVSection[] {
  // 1. Try JSON Resume first (Standard)
  if (fs.existsSync(RESUME_PATH)) {
    try {
      const content = fs.readFileSync(RESUME_PATH, 'utf-8');
      const data = JSON.parse(content) as JsonResume;
      return parseJsonResume(data);
    } catch (e) {
      console.error('Error parsing resume.json', e);
    }
  }

  // 2. Fallback to al-folio cv.yml
  if (fs.existsSync(CV_PATH)) {
    const content = fs.readFileSync(CV_PATH, 'utf-8');
    const data = yaml.load(content);

    // Handle both old and new CV formats
    if (Array.isArray(data)) {
      return data as CVSection[];
    }

    if (data && typeof data === 'object' && 'sections' in data) {
      return (data as { sections: CVSection[] }).sections;
    }
  }

  return [];
}

/**
 * Get a specific CV section by title
 */
export function getCVSection(title: string): CVSection | undefined {
  const sections = loadCV();
  return sections.find((section) => section.title.toLowerCase() === title.toLowerCase());
}
