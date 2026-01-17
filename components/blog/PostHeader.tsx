/**
 * Post Header Component
 * Displays the header of a blog post (title, date, meta)
 */

import type { PostFrontmatter } from '@/lib/content/blog';
import { formatDate } from '@/lib/utils/date';

interface PostHeaderProps {
  frontmatter: PostFrontmatter;
}

export default function PostHeader({ frontmatter }: PostHeaderProps) {
  const { title, date, description, categories, tags } = frontmatter;

  return (
    <header className="mb-12 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        {title}
      </h1>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-mono bg-gray-50 dark:bg-gray-800 inline-block px-3 py-1 rounded-full">
        <time dateTime={date}>{formatDate(date, 'MMMM d, yyyy')}</time>
      </p>

      {description && (
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed italic border-l-4 border-orange-color pl-4 text-left">
          {description}
        </p>
      )}

      <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm max-w-2xl mx-auto border-t border-b border-gray-100 dark:border-gray-800 py-4">
        {categories && categories.length > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-2">
            <span className="font-bold text-gray-700 dark:text-gray-200">Categories:</span>
            {categories.map((category, index) => (
              <span key={category}>
                <a
                  href={`/blog/category/${category}`}
                  className="text-gray-600 dark:text-gray-400 hover:text-orange-color transition-colors underline decoration-dotted underline-offset-2"
                >
                  {category}
                </a>
                {index < categories.length - 1 && ', '}
              </span>
            ))}
          </div>
        )}

        {tags && tags.length > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-2">
            <span className="font-bold text-gray-700 dark:text-gray-200">Tags:</span>
            {tags.map((tag, index) => (
              <span key={tag}>
                <a
                  href={`/blog/tag/${tag}`}
                  className="text-gray-600 dark:text-gray-400 hover:text-orange-color transition-colors underline decoration-dotted underline-offset-2"
                >
                  #{tag}
                </a>
                {index < tags.length - 1 && ' '}
              </span>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
