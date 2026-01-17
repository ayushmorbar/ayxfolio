'use client';

/**
 * Publication Card Component
 * Displays a single publication with all its details and links
 */

import type { Publication } from '@/lib/bibtex/types';
import { siteConfig } from '@/lib/config/site';
import NextImage from 'next/image';
import { useState } from 'react';

interface PublicationCardProps {
  publication: Publication;
  showAbstract?: boolean;
}

export default function PublicationCard({
  publication,
  showAbstract = true,
}: PublicationCardProps) {
  const [showBibtex, setShowBibtex] = useState(false);
  const [showAbstractState, setShowAbstractState] = useState(false);

  const {
    title,
    authors,
    year,
    journal,
    booktitle,
    volume,
    number,
    pages,
    doi,
    abstract,
    html,
    pdf,
    arxiv,
    code,
    slides,
    poster,
    video,
    blog,
    website,
    award,
    preview,
    abbr,
    bibtex,
    altmetric,
    dimensions,
    googleScholarId,
    citationCount,
  } = publication;

  const venue = journal || booktitle;

  return (
    <div className="flex flex-col sm:flex-row gap-6 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
      {/* Preview thumbnail */}
      {/* Preview thumbnail */}
      {preview && (
        <div className="sm:w-32 flex-shrink-0">
          <NextImage
            src={preview.includes('/') ? preview : `/assets/img/publication_preview/${preview}`}
            alt={title}
            width={150}
            height={100}
            className="w-full rounded shadow-sm"
            unoptimized={preview.toLowerCase().endsWith('.gif')}
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        {/* Abbreviation badge and award */}
        <div className="flex flex-wrap gap-2 mb-2">
          {abbr && (
            <abbr className="px-2 py-0.5 text-xs font-bold uppercase bg-orange-color text-white rounded">
              {abbr}
            </abbr>
          )}
          {award && (
            <abbr
              className="px-2 py-0.5 text-xs font-bold uppercase border border-orange-color text-orange-color rounded flex items-center gap-1 cursor-help"
              title={award}
            >
              🏆 {award}
            </abbr>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold mb-2 leading-tight text-gray-900 dark:text-gray-100">
          {title}
        </h3>

        {/* Authors */}
        <div className="text-gray-700 dark:text-gray-300 mb-2">
          {authors.map((author, index) => (
            <span key={index}>
              {author.url ? (
                <a
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-color transition-colors hover:underline"
                >
                  {author.full}
                </a>
              ) : author.isSelf ? (
                <em className="font-semibold text-gray-900 dark:text-gray-100">{author.full}</em>
              ) : (
                <span>{author.full}</span>
              )}
              {index < authors.length - 1 && ', '}
            </span>
          ))}
        </div>

        {/* Venue */}
        {venue && (
          <div className="text-sm text-gray-600 dark:text-gray-400 italic mb-3">
            <em>{venue}</em>
            {volume && `, ${volume}`}
            {number && `(${number})`}
            {pages && `, pp. ${pages}`}
            {year && `, ${year}`}
          </div>
        )}

        {/* Links */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {abstract && showAbstract && (
            <button
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              onClick={() => setShowAbstractState(!showAbstractState)}
              type="button"
            >
              Abstract
            </button>
          )}
          {bibtex && (
            <button
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              onClick={() => setShowBibtex(!showBibtex)}
              type="button"
            >
              BibTeX
            </button>
          )}
          {html && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={html}
              target="_blank"
              rel="noopener noreferrer"
            >
              HTML
            </a>
          )}
          {pdf && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              PDF
            </a>
          )}
          {arxiv && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={`https://arxiv.org/abs/${arxiv}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              arXiv
            </a>
          )}
          {doi && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={`https://doi.org/${doi}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              DOI
            </a>
          )}
          {code && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={code}
              target="_blank"
              rel="noopener noreferrer"
            >
              Code
            </a>
          )}
          {slides && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={slides}
              target="_blank"
              rel="noopener noreferrer"
            >
              Slides
            </a>
          )}
          {poster && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={poster}
              target="_blank"
              rel="noopener noreferrer"
            >
              Poster
            </a>
          )}
          {video && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={video}
              target="_blank"
              rel="noopener noreferrer"
            >
              Video
            </a>
          )}
          {blog && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={blog}
              target="_blank"
              rel="noopener noreferrer"
            >
              Blog
            </a>
          )}
          {website && (
            <a
              className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              href={website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Website
            </a>
          )}
        </div>

        {/* Citation Badges - Altmetric & Dimensions like al-folio */}
        {(altmetric || dimensions || (googleScholarId && typeof citationCount === 'number')) && (
          <div className="flex gap-2 mt-3">
            {altmetric && (
              <div
                className="altmetric-embed"
                data-badge-type="donut"
                data-altmetric-id={altmetric}
              />
            )}
            {dimensions && doi && (
              <span
                className="__dimensions_badge_embed__"
                data-doi={doi}
                data-style="small_circle"
              />
            )}
            {googleScholarId && typeof citationCount === 'number' && (
              <a
                href={`https://scholar.google.com/citations?view_op=view_citation&hl=en&user=${siteConfig.socials.scholar}&citation_for_view=${siteConfig.socials.scholar}:${googleScholarId}`}
                aria-label="Google Scholar link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <img
                  src={`https://img.shields.io/badge/scholar-${citationCount}-4285F4?logo=googlescholar&labelColor=beige`}
                  alt={`${citationCount} Google Scholar citations`}
                />
              </a>
            )}
          </div>
        )}

        {/* Expandable abstract */}
        {abstract && showAbstractState && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded text-sm text-gray-600 dark:text-gray-300 leading-relaxed border border-gray-200 dark:border-gray-700">
            <p>{abstract}</p>
          </div>
        )}

        {/* Expandable BibTeX */}
        {bibtex && showBibtex && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded overflow-x-auto border border-gray-200 dark:border-gray-700">
            <pre className="text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre">
              <code>{bibtex}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
