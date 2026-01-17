/**
 * Repositories Page
 * Displays GitHub repositories with trophies (al-folio style)
 */

import GithubTrophies from '@/components/shared/GithubTrophies';
import RepoCard from '@/components/shared/RepoCard';
import { siteConfig } from '@/lib/config/site';
import { getGithubRepos, getGithubUsers } from '@/lib/content/repositories';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Repositories | ${siteConfig.title}`,
  description: `Open source repositories by ${siteConfig.firstName} ${siteConfig.lastName}`,
};

export default function RepositoriesPage() {
  const repos = getGithubRepos();
  const users = getGithubUsers();

  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Repositories</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Open source projects and contributions
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-8">
        {/* GitHub Trophies Section - like al-folio */}
        {users.length > 0 && (
          <section className="mb-12 text-center">
            {users.map((user) => (
              <GithubTrophies key={user} username={user} />
            ))}
          </section>
        )}

        {users.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
              GitHub Profiles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {users.map((user) => (
                <div key={user} className="w-full">
                  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg hover:border-orange-color dark:hover:border-orange-color transition-all duration-300">
                    <div className="text-center">
                      <a
                        href={`https://github.com/${user}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-900 dark:text-gray-100 font-bold hover:text-orange-color transition-colors inline-flex items-center text-lg"
                      >
                        <i className="fa-brands fa-github mr-2 text-2xl" /> {user}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {repos.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
              Featured Repositories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {repos.map((repo) => (
                <div key={repo} className="w-full h-full">
                  <RepoCard repo={repo} />
                </div>
              ))}
            </div>
          </section>
        )}

        {users.length === 0 && repos.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 italic">
            No repositories configured. Add repositories to{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
              content/_data/repositories.yml
            </code>
            .
          </p>
        )}
      </div>
    </>
  );
}
