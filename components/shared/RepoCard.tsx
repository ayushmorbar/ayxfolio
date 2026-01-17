'use client';

/**
 * GitHub Repository Card Component
 * Displays a GitHub repository using the GitHub API (client-side)
 * Now supports GitHub token for higher rate limits
 */

import { API_CONFIG, API_URLS } from '@/lib/constants';
import { useEffect, useState } from 'react';

interface RepoData {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

interface RepoCardProps {
  repo: string; // Format: "owner/repo"
}

export default function RepoCard({ repo }: RepoCardProps) {
  const [data, setData] = useState<RepoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRepo() {
      try {
        const response = await fetch(API_URLS.GITHUB_REPOS(repo), {
          headers: API_CONFIG.GITHUB.HEADERS,
        });
        if (!response.ok) {
          throw new Error('Failed to fetch repository');
        }
        const repoData = await response.json();
        setData(repoData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchRepo();
  }, [repo]);

  if (loading) {
    return (
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="border border-red-200 dark:border-red-800 rounded-lg p-4">
        <p className="text-red-600 dark:text-red-400 text-sm">
          {error || 'Failed to load repository'}
        </p>
      </div>
    );
  }

  return (
    <a
      href={data.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-orange-color dark:hover:border-orange-color transition-colors"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{data.name}</h3>
          {data.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{data.description}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
            {data.language && (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                {data.language}
              </span>
            )}
            <span className="flex items-center gap-1">
              <i className="ti ti-star text-sm" />
              {data.stargazers_count}
            </span>
            <span className="flex items-center gap-1">
              <i className="ti ti-git-fork text-sm" />
              {data.forks_count}
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
