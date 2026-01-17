/**
 * Post Card Component
 * Displays a blog post preview in listings
 * Supports external redirects with icon indicator
 */

import type { Post } from '@/lib/content/blog';
import { formatDate } from '@/lib/utils/date';
import { formatReadingTime } from '@/lib/utils/reading-time';
import Image from 'next/image';
import Link from 'next/link';

interface PostCardProps {
  post: Post;
}

// External link icon SVG (matches al-folio)
function ExternalLinkIcon() {
  return (
    <svg
      width="1rem"
      height="1rem"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      className="external-link-icon ms-1"
      style={{ verticalAlign: 'middle' }}
    >
      <path
        d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9"
        className="icon_svg-stroke"
        stroke="#999"
        strokeWidth="1.5"
        fill="none"
        fillRule="evenodd"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PostCard({ post }: PostCardProps) {
  const { slug, frontmatter, excerpt, readingTime } = post;
  const { title, date, categories, tags, thumbnail, redirect, external_source } = frontmatter;

  // Helper to resolve image path
  const resolveImagePath = (src: string) => {
    if (src.startsWith('http') || src.startsWith('//')) return src;
    if (src.startsWith('/')) return src;
    if (src.startsWith('assets/')) return `/${src}`;
    return `/img/${src}`;
  };

  const thumbnailSrc = thumbnail ? resolveImagePath(thumbnail) : null;

  // Determine the link URL
  const isExternal = redirect && redirect.includes('://');
  const postUrl = redirect ? (isExternal ? redirect : redirect) : `/blog/${slug}`;

  // Link component logic is handled inline below

  return (
    <li className="flex flex-col md:flex-row gap-6 mb-8 py-8 items-start">
      {thumbnailSrc && (
        <div className="md:w-1/3 w-full flex-shrink-0">
          <Link
            href={postUrl}
            className="block overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow relative aspect-video"
          >
            <Image
              src={thumbnailSrc}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </Link>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="flex flex-wrap items-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
          <time dateTime={date}>{formatDate(date)}</time>
          <span className="mx-2">·</span>
          <span className="reading-time">{formatReadingTime(readingTime)}</span>
          {external_source && (
            <>
              <span className="mx-2">·</span>
              <span className="text-orange-color">{external_source}</span>
            </>
          )}
          {categories && categories.length > 0 && (
            <>
              <span className="mx-2">·</span>
              {categories.map((category, index) => (
                <span key={category}>
                  <Link
                    href={`/blog/category/${category}`}
                    className="hover:text-orange-color transition-colors"
                  >
                    {category}
                  </Link>
                  {index < categories.length - 1 && ', '}
                </span>
              ))}
            </>
          )}
        </p>

        <h3 className="text-2xl font-bold mb-3 leading-tight">
          {isExternal ? (
            <a
              href={postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors"
            >
              {title}
              <ExternalLinkIcon />
            </a>
          ) : (
            <Link
              href={postUrl}
              className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors"
            >
              {title}
            </Link>
          )}
        </h3>

        {excerpt && (
          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{excerpt}</p>
        )}

        {tags && tags.length > 0 && (
          <p className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded hover:bg-orange-color hover:text-white transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}
