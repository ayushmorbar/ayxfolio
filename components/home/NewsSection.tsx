import { getLatestNews } from '@/lib/content/news';
import { format } from 'date-fns';
import Link from 'next/link';

interface NewsSectionProps {
  limit?: number;
}

export function NewsSection({ limit = 5 }: NewsSectionProps) {
  const newsItems = getLatestNews(limit);

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 mt-8 pb-2 border-b border-gray-200 dark:border-gray-700">
        <Link
          href="/news"
          className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors"
        >
          News
        </Link>
      </h2>
      <div className="w-full overflow-x-auto">
        {newsItems.length > 0 ? (
          <div className="w-full">
            <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
              <tbody>
                {newsItems.map((item) => (
                  <tr
                    key={item.slug}
                    className="border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <th
                      scope="row"
                      className="py-2 pr-4 font-normal whitespace-nowrap min-w-[120px] w-1/5 text-gray-900 dark:text-gray-100 align-top"
                    >
                      {format(new Date(item.frontmatter.date), 'MMM d, yyyy')}
                    </th>
                    <td className="py-2 align-top">
                      {item.frontmatter.inline ? (
                        <span dangerouslySetInnerHTML={{ __html: item.content }} />
                      ) : (
                        <Link
                          className="text-gray-900 dark:text-gray-100 font-medium hover:text-orange-color transition-colors"
                          href={`/news/${item.slug}`}
                        >
                          {item.content.split('\n')[0] || 'Announcement'}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 italic">No news so far...</p>
        )}
      </div>
    </>
  );
}
