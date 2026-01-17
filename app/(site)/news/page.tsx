/**
 * News Archive Page
 * Displays all news and announcements
 */

import { siteConfig } from '@/lib/config/site';
import { getAllNews } from '@/lib/content/news';
import { formatDate } from '@/lib/utils/date';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `News | ${siteConfig.title}`,
  description: 'News and announcements',
};

export default function NewsPage() {
  const news = getAllNews();

  // Group by year
  const byYear: Record<string, typeof news> = {};
  news.forEach((item) => {
    const year = new Date(item.frontmatter.date).getFullYear().toString();
    if (!byYear[year]) {
      byYear[year] = [];
    }
    byYear[year].push(item);
  });

  const years = Object.keys(byYear).sort((a, b) => parseInt(b) - parseInt(a));

  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">News</h1>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-8">
        {years.length > 0 ? (
          <div className="space-y-12">
            {years.map((year) => (
              <div key={year} className="relative">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
                  {year}
                </h2>
                <div className="space-y-6">
                  {byYear[year]?.map((item) => (
                    <div key={item.slug} className="flex flex-col sm:flex-row gap-4">
                      <div className="sm:w-32 flex-shrink-0">
                        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          {formatDate(item.frontmatter.date, 'MMM d')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div
                          className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 prose-a:text-orange-color hover:prose-a:text-orange-600 prose-a:transition-colors"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 italic">
            No news available. Add news to{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">
              content/_news/
            </code>
            .
          </p>
        )}
      </div>
    </>
  );
}
