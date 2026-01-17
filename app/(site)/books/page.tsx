/**
 * Books Page
 * Displays book collection with reviews
 */

import { siteConfig } from '@/lib/config/site';
import { getAllBooks } from '@/lib/content/books';
import { markdownToHtml } from '@/lib/utils/markdown';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Books | ${siteConfig.title}`,
  description: 'Book recommendations and reviews',
};

function StarRating({ rating }: { rating: number }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <i
        key={i}
        className={`ti ${i <= rating ? 'ti-star-filled' : 'ti-star'}`}
        style={{ color: i <= rating ? 'gold' : 'gray' }}
      />
    );
  }
  return <span className="star-rating">{stars}</span>;
}

export default async function BooksPage() {
  const booksData = getAllBooks();

  // Convert markdown content to HTML
  const books = await Promise.all(
    booksData.map(async (book) => ({
      ...book,
      contentHtml: book.content ? await markdownToHtml(book.content) : '',
    }))
  );

  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Books</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          A collection of books I&apos;ve read and recommend
        </p>

        <blockquote className="max-w-3xl mx-auto mt-8 px-6 py-4 border-l-4 border-orange-color bg-white dark:bg-gray-900 rounded-r-lg shadow-sm text-left">
          <p className="mb-4 text-gray-700 dark:text-gray-300 italic text-lg leading-relaxed">
            What an astonishing thing a book is. It&apos;s a flat object made from a tree with
            flexible parts on which are imprinted lots of funny dark squiggles. But one glance at it
            and you&apos;re inside the mind of another person, maybe somebody dead for thousands of
            years. Across the millennia, an author is speaking clearly and silently inside your
            head, directly to you. Writing is perhaps the greatest of human inventions, binding
            together people who never knew each other, citizens of distant epochs. Books break the
            shackles of time. A book is proof that humans are capable of working magic.
          </p>
          <footer className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Carl Sagan, Cosmos, Part 11: The Persistence of Memory (1980)
          </footer>
        </blockquote>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-8">
        {books.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map((book) => (
              <div key={book.slug} className="mb-4">
                <div className="flex flex-col h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg hover:border-orange-color dark:hover:border-orange-color transition-all duration-300">
                  {book.frontmatter.image && (
                    <div className="h-64 overflow-hidden relative bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
                      <img
                        src={book.frontmatter.image}
                        alt={book.frontmatter.title}
                        className="max-h-full max-w-full object-contain shadow-md"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-gray-100">
                      {book.frontmatter.title}
                    </h3>
                    {book.frontmatter.author && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        by {book.frontmatter.author}
                      </p>
                    )}
                    {book.frontmatter.rating && (
                      <div className="mb-4">
                        <StarRating rating={book.frontmatter.rating} />
                      </div>
                    )}

                    {book.frontmatter.review && (
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 italic border-l-2 border-orange-color pl-3">
                        &ldquo;{book.frontmatter.review}&rdquo;
                      </p>
                    )}

                    {book.contentHtml && (
                      <div
                        className="prose dark:prose-invert text-sm max-w-none text-gray-600 dark:text-gray-300 mt-auto"
                        dangerouslySetInnerHTML={{ __html: book.contentHtml }}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 italic">
            No books available. Add books to{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
              content/_books/
            </code>
            .
          </p>
        )}
      </div>
    </>
  );
}
