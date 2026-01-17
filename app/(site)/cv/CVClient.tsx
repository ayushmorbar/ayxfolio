/**
 * CV Page Client Component
 * Includes sidebar navigation
 */

'use client';

import CVSectionComponent from '@/components/cv/CVSection';
import { CVSidebar } from '@/components/cv/CVSidebar';
import type { CVSection } from '@/lib/content/cv';

interface CVClientProps {
  sections: CVSection[];
}

export default function CVClient({ sections }: CVClientProps) {
  // Generate slug from title
  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .trim();

  return (
    <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 max-w-6xl">
      {/* Sidebar - Desktop Only (sticky) */}
      <CVSidebar sections={sections} />

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {sections.length > 0 ? (
          sections.map((section, index) => (
            <div key={index} id={slugify(section.title)}>
              <CVSectionComponent section={section} />
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400">
            CV data not available. Please add content to{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
              content/_data/cv.yml
            </code>
            .
          </p>
        )}
      </div>
    </div>
  );
}
