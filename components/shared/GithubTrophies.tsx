'use client';

/**
 * GitHub Profile Trophies Component
 * Displays GitHub profile trophies using github-profile-trophy service
 * Matches al-folio's repo_trophies.liquid with proper theme support
 */

import { useTheme } from '@/lib/theme/context';

interface GithubTrophiesProps {
  username: string;
}

export default function GithubTrophies({ username }: GithubTrophiesProps) {
  const { resolvedTheme } = useTheme();
  const baseUrl = 'https://github-profile-trophy.vercel.app';

  // Select theme based on current site theme
  const theme = resolvedTheme === 'dark' ? 'onedark' : 'flat';

  return (
    <div className="repo-trophies text-center p-3">
      <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
        {/* Desktop - 6 columns */}
        <picture className="d-none d-md-block">
          <img
            alt={`${username} GitHub trophies`}
            src={`${baseUrl}/?username=${username}&theme=${theme}&margin-w=15&margin-h=15&no-bg=true&rank=-C&column=6`}
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </picture>

        {/* Tablet - 4 columns */}
        <picture className="d-none d-sm-block d-md-none">
          <img
            alt={`${username} GitHub trophies`}
            src={`${baseUrl}/?username=${username}&theme=${theme}&margin-w=15&margin-h=15&no-bg=true&rank=-C&column=4`}
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </picture>

        {/* Mobile - 3 columns */}
        <picture className="d-block d-sm-none">
          <img
            alt={`${username} GitHub trophies`}
            src={`${baseUrl}/?username=${username}&theme=${theme}&margin-w=15&margin-h=15&no-bg=true&rank=-C&column=3`}
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </picture>
      </a>
    </div>
  );
}
