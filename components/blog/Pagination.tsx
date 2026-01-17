/**
 * Pagination Component
 * For navigating through paginated content
 */

import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Show limited pages with ellipsis
  const visiblePages: (number | 'ellipsis')[] = [];
  pages.forEach((page) => {
    if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
      visiblePages.push(page);
    } else if (visiblePages.length > 0 && visiblePages[visiblePages.length - 1] !== 'ellipsis') {
      visiblePages.push('ellipsis');
    }
  });

  const getPageUrl = (page: number) => {
    if (page === 1) {
      return basePath;
    }
    return `${basePath}/page/${page}`;
  };

  return (
    <nav className="flex justify-center mt-12" aria-label="Blog pagination">
      <ul className="flex items-center space-x-2">
        {/* Previous */}
        {currentPage > 1 && (
          <li>
            <Link
              href={getPageUrl(currentPage - 1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-orange-color hover:text-white hover:border-orange-color transition-colors"
              aria-label="Previous page"
            >
              <i className="ti ti-chevron-left" />
            </Link>
          </li>
        )}

        {/* Page numbers */}
        {visiblePages.map((page, index) =>
          page === 'ellipsis' ? (
            <li
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-10 h-10 text-gray-400"
            >
              <span>…</span>
            </li>
          ) : (
            <li key={page}>
              <Link
                href={getPageUrl(page as number)}
                className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                  page === currentPage
                    ? 'bg-orange-color border-orange-color text-white'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-orange-color hover:text-orange-color'
                }`}
              >
                {page}
              </Link>
            </li>
          )
        )}

        {/* Next */}
        {currentPage < totalPages && (
          <li>
            <Link
              href={getPageUrl(currentPage + 1)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-orange-color hover:text-white hover:border-orange-color transition-colors"
              aria-label="Next page"
            >
              <i className="ti ti-chevron-right" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
