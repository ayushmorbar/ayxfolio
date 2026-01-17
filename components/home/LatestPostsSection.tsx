import { getLatestPosts } from '@/lib/content/blog';
import { format } from 'date-fns';
import Link from 'next/link';

interface LatestPostsSectionProps {
  limit?: number;
}

export function LatestPostsSection({ limit = 3 }: LatestPostsSectionProps) {
  const latestPosts = getLatestPosts(limit);

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 mt-8 pb-2 border-b border-gray-200 dark:border-gray-700">
        <Link
          href="/blog"
          className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors"
        >
          Latest Posts
        </Link>
      </h2>
      <div className="w-full overflow-x-auto">
        {latestPosts.length > 0 ? (
          <div className="w-full">
            <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
              <tbody>
                {latestPosts.map((post) => (
                  <tr
                    key={post.slug}
                    className="border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <th
                      scope="row"
                      className="py-2 pr-4 font-normal whitespace-nowrap min-w-[120px] w-1/5 text-gray-900 dark:text-gray-100 align-top"
                    >
                      {format(new Date(post.frontmatter.date), 'MMM d, yyyy')}
                    </th>
                    <td className="py-2 align-top">
                      <Link
                        className="text-gray-900 dark:text-gray-100 font-medium hover:text-orange-color transition-colors"
                        href={`/blog/${post.slug}`}
                      >
                        {post.frontmatter.title}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500 italic">No posts so far...</p>
        )}
      </div>
    </>
  );
}
