/**
 * CV Page
 * Matches al-folio cv.liquid layout with sticky TOC sidebar
 */

import { siteConfig } from '@/lib/config/site';
import { loadCV } from '@/lib/content/cv';
import type { Metadata } from 'next';
import Link from 'next/link';
import CVClient from './CVClient';

export const metadata: Metadata = {
  title: `CV | ${siteConfig.title}`,
  description: `Curriculum Vitae of ${siteConfig.firstName} ${siteConfig.lastName}`,
};

export default function CVPage() {
  const sections = loadCV();

  return (
    <div className="min-h-screen">
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800 relative">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Curriculum Vitae</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
          This is a description of the page. You can modify it in{' '}
          <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
            app/(site)/cv/page.tsx
          </code>
          . You can also change or remove the top pdf download button.
        </p>

        <div className="absolute top-4 right-4 md:top-8 md:right-8">
          <Link
            href="/pdf/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-orange-color transition-colors text-2xl"
            title="Download PDF"
          >
            <i className="fa-solid fa-file-pdf" />
          </Link>
        </div>
      </div>

      <div className="py-8">
        <CVClient sections={sections} />
      </div>
    </div>
  );
}
