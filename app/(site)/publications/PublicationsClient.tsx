'use client';

/**
 * Publications Page Client Component
 * Handles client-side search and filtering
 */

import BibSearch from '@/components/publications/BibSearch';
import PublicationList from '@/components/publications/PublicationList';
import type { Publication, PublicationGroup } from '@/lib/bibtex/types';
import { useCallback, useMemo, useState } from 'react';

/**
 * Client-side search implementation (no fs dependency)
 */
function searchPublicationsClient(publications: Publication[], query: string): Publication[] {
  const lowerQuery = query.toLowerCase();

  return publications.filter((pub) => {
    const searchableText = [
      pub.title,
      pub.abstract || '',
      pub.journal || '',
      pub.booktitle || '',
      ...pub.authors.map((a) => a.full),
      String(pub.year),
      pub.abbr || '',
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(lowerQuery);
  });
}

/**
 * Client-side grouping by year (no fs dependency)
 */
function groupByYearClient(publications: Publication[]): PublicationGroup[] {
  const groups = new Map<number, Publication[]>();

  for (const pub of publications) {
    const existing = groups.get(pub.year) || [];
    existing.push(pub);
    groups.set(pub.year, existing);
  }

  const sortedYears = Array.from(groups.keys()).sort((a, b) => b - a);

  return sortedYears.map((year) => ({
    label: String(year),
    publications: groups.get(year) || [],
  }));
}

interface PublicationsClientProps {
  publications: Publication[];
  initialGroups: PublicationGroup[];
}

export default function PublicationsClient({
  publications,
  initialGroups,
}: PublicationsClientProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) {
      return initialGroups;
    }

    const filtered = searchPublicationsClient(publications, searchQuery);
    return groupByYearClient(filtered);
  }, [publications, initialGroups, searchQuery]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const totalCount = publications.length;
  const filteredCount = filteredGroups.reduce(
    (acc: number, group: PublicationGroup) => acc + group.publications.length,
    0
  );

  return (
    <div className="min-h-screen">
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Publications</h1>
        {totalCount > 0 && (
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {searchQuery
              ? `Showing ${filteredCount} of ${totalCount} publications`
              : `${totalCount} publications`}
          </p>
        )}
      </div>

      <div className="container mx-auto px-4 max-w-5xl py-8">
        <BibSearch onSearch={handleSearch} />
        <PublicationList groups={filteredGroups} />
      </div>
    </div>
  );
}
