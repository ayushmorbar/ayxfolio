import { getSelectedPublications } from '@/lib/bibtex/parser';
import { loadPublications } from '@/lib/bibtex/publications';
import NextImage from 'next/image';
import Link from 'next/link';

export function SelectedPapersSection() {
  const allPublications = loadPublications();
  const selectedPubs = getSelectedPublications(allPublications);

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 mt-8 pb-2 border-b border-gray-200 dark:border-gray-700">
        <Link
          href="/publications"
          className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors"
        >
          Selected Publications
        </Link>
      </h2>
      <div className="mb-10">
        {selectedPubs.length > 0 ? (
          <ol className="list-none p-0 space-y-6">
            {selectedPubs.map((pub) => (
              <li key={pub.citationKey} className="group">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Preview or Abbreviation */}
                  {pub.preview ? (
                    <div className="sm:w-1/6 flex-shrink-0">
                      <NextImage
                        src={
                          pub.preview.includes('/')
                            ? pub.preview
                            : `/assets/img/publication_preview/${pub.preview}`
                        }
                        alt={pub.title}
                        width={150}
                        height={100}
                        className="w-full rounded shadow-sm"
                        unoptimized={pub.preview.toLowerCase().endsWith('.gif')}
                      />
                    </div>
                  ) : pub.abbr ? (
                    <div className="sm:w-1/6 flex-shrink-0">
                      <abbr
                        className="inline-block px-2 py-1 text-xs font-bold text-white bg-orange-color rounded shadow-sm no-underline"
                        title={pub.abbr}
                      >
                        {pub.abbr}
                      </abbr>
                    </div>
                  ) : null}
                  <div className={`flex-1 ${pub.abbr || pub.preview ? '' : 'sm:ml-[16.666667%]'}`}>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      {pub.title}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                      {pub.authors.map((a) => a.full).join(', ')}
                    </div>
                    <div className="italic text-gray-500 dark:text-gray-400 text-sm mb-2">
                      {pub.journal || pub.booktitle}
                      {pub.year && `, ${pub.year}`}
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm">
                      {pub.abstract && (
                        <button className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded hover:border-orange-color hover:text-orange-color transition-colors">
                          ABS
                        </button>
                      )}
                      {pub.doi && (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded hover:border-orange-color hover:text-orange-color transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          DOI
                        </a>
                      )}
                      {pub.html && (
                        <a
                          href={pub.html}
                          className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded hover:border-orange-color hover:text-orange-color transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          HTML
                        </a>
                      )}
                      {pub.pdf && (
                        <a
                          href={pub.pdf}
                          className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded hover:border-orange-color hover:text-orange-color transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          PDF
                        </a>
                      )}
                      <button className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded hover:border-orange-color hover:text-orange-color transition-colors">
                        BibTeX
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-gray-500 italic">
            No selected publications yet. Add{' '}
            <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 text-sm">
              selected: true
            </code>{' '}
            to publications in papers.bib
          </p>
        )}
      </div>
    </>
  );
}
