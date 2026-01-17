/**
 * Repositories Content Loader
 * Utilities for loading repository data
 */

import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';

const REPOS_PATH = path.join(process.cwd(), 'content', '_data', 'repositories.yml');

export interface Repository {
  repo: string;
  description?: string;
}

export interface RepositoryData {
  github_users?: string[];
  github_repos?: string[];
}

/**
 * Load repositories from YAML file
 */
export function loadRepositories(): RepositoryData {
  if (!fs.existsSync(REPOS_PATH)) {
    return { github_users: [], github_repos: [] };
  }

  const content = fs.readFileSync(REPOS_PATH, 'utf-8');
  const data = yaml.load(content) as RepositoryData;

  return {
    github_users: data?.github_users || [],
    github_repos: data?.github_repos || [],
  };
}

/**
 * Get all user repositories to display
 */
export function getGithubUsers(): string[] {
  const data = loadRepositories();
  return data.github_users || [];
}

/**
 * Get specific repositories to display
 */
export function getGithubRepos(): string[] {
  const data = loadRepositories();
  return data.github_repos || [];
}
