'use client';

import { EXTERNAL_LINKS } from '@/lib/constants';
import { siteConfig } from '@/lib/config/site';
import Link from 'next/link';
import Newsletter from '../shared/Newsletter';

/**
 * Footer component matching al-folio footer.liquid structure
 * Now uses constants for external links
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Common footer content
  const FooterContent = () => (
    <div className="container mx-auto mt-0">
      <Newsletter />
      &copy; {currentYear} {siteConfig.firstName} {siteConfig.lastName}. Powered by{' '}
      <Link
        href={EXTERNAL_LINKS.NEXTJS}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-orange-color transition-colors"
      >
        Next.js
      </Link>
      {siteConfig.socials.github && (
        <>
          {' '}
          with{' '}
          <Link
            href={`https://github.com/${siteConfig.socials.github}/ayxfolio`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-color transition-colors"
          >
            Ayxfolio
          </Link>{' '}
          theme, based on{' '}
          <Link
            href={EXTERNAL_LINKS.AL_FOLIO}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-color transition-colors"
          >
            al-folio
          </Link>
        </>
      )}
      .
    </div>
  );

  if (siteConfig.footerFixed) {
    // Fixed footer
    return (
      <footer className="fixed bottom-0 w-full z-10 bg-white dark:bg-grey-900 border-t border-gray-200 dark:border-gray-800 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
        <FooterContent />
      </footer>
    );
  }

  // Sticky footer
  return (
    <footer className="sticky bottom-0 z-10 bg-white dark:bg-grey-900 border-t border-gray-200 dark:border-gray-800 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
      <FooterContent />
    </footer>
  );
}
