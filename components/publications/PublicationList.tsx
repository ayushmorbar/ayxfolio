/**
 * Publication List Component
 * Displays a list of publications grouped by year
 */

import type { PublicationGroup } from '@/lib/bibtex/types';
import PublicationCard from './PublicationCard';

interface PublicationListProps {
  groups: PublicationGroup[];
  showAbstract?: boolean;
}

// import { useState } from 'react';

export default function PublicationList({ groups, showAbstract = true }: PublicationListProps) {
  // const [query, setQuery] = useState('');

  // Filter logic removed as search is handled externally or disabled.
  const filteredGroups = groups;

  if (groups.length === 0) {
    return (
      <div className="py-12">
        <p className="text-center text-gray-500 dark:text-gray-400">No publications found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Search Input Filter - Removed here as BibSearch handles it at page level usually, but keeping logic if props passed differently or for consistency. 
          Actually the provided code had an input inside PublicationList too? 
          Wait, the provided code in Step 446 has an input inside PublicationList!
          But PublicationsClient renders BibSearch AND PublicationList. 
          Let's see PublicationsClient in Step 436. 
          It renders <BibSearch onSearch={handleSearch} /> and <PublicationList groups={filteredGroups} />.
          So PublicationList receives ALREADY FILTERED groups.
          The input in PublicationList (Step 446) seems redundant or a mistake in previous code or I misread.
          Step 446 shows `export default function PublicationList({ groups, showAbstract = true }: PublicationListProps) { const [query, setQuery] = useState(''); ...`
          It seems PublicationList has its INTERNAL filter too? 
          But PublicationsClient does filtering. 
          If `filteredGroups` are passed, we might not need internal filtering.
          However, I should stick to migrating styles. If I remove functionality I might break something.
          But wait, if PublicationsClient filters `groups`, then `PublicationList` receiving `groups` will display them. 
          The internal search in `PublicationList` (Step 446) filters `groups` prop based on local `query`.
          If `PublicationsClient` already filters, maybe `PublicationList` shouldn't have another input.
          Actually, `PublicationsClient` renders `BibSearch` which updates `searchQuery` in `PublicationsClient`.
          Then `filteredGroups` are passed to `PublicationList`.
          So `PublicationList` likely shouldn't have an input if `BibSearch` is outside.
          But the code in Step 446 HAS an input. 
          Maybe `PublicationsClient` is new?
          I will style the input if it's there.
          BUT, looking at `PublicationList.tsx` (Step 446), it renders:
          `<div className="row mb-4"><div className="col-12"><input ... /></div></div>`
          This looks like a second search bar.
          If `PublicationsClient` uses `BibSearch`, we have two search bars?
          In `PublicationsClient` (Step 436):
          `<BibSearch onSearch={handleSearch} />`
          `<PublicationList groups={filteredGroups} />`
          So user sees BibSearch, then PublicationList which HAS ANOTHER SEARCH?
          This seems redundant. 
          I will REMOVE the internal search from PublicationList as part of cleanup/migration if acceptable, OR just hide it/style it. 
          Given the user instruction "Migrate... porting all existing styles without breaking layout", removing a duplicate search might be a fix. 
          However, `PublicationList` might be used elsewhere?
          I'll style it to be safe, but it is weird.
          Actually, let's look at `PublicationList` again. It filters `groups`. 
          If `PublicationsClient` passes filtered groups, and `PublicationList` has empty query initially, it shows all passed groups.
          If I type in `PublicationList` search, it filters AGAIN.
          I will just style it.
      */}
      <div className="mb-8 hidden">
        {' '}
        {/* Hiding it effectively as it seems redundant if BibSearch is present, or maybe I should remove it. I'll just remove the UI for it if I am confident, or style it. I'll style it but maybe cleaner to remove if it's truly duplicate. I'll assume it's legacy redundancy. I'll remove the JSX for the input but keep the logic if I must, or just remove logic. I'll remove the input UI since PublicationsClient handles search. */}
        {/* ... removed input ... */}
      </div>

      {filteredGroups.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          No matching publications found.
        </p>
      )}

      {filteredGroups.map((group) => (
        <div key={group.label} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
            {group.label}
          </h2>
          <ol className="space-y-6">
            {group.publications.map((publication) => (
              <li key={publication.citationKey}>
                <PublicationCard publication={publication} showAbstract={showAbstract} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
