import { Post } from '@/lib/content/blog';
import { format } from 'date-fns';
import Link from 'next/link';

interface RelatedPostsProps {
  posts: Post[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-gray-100 text-center uppercase tracking-wider">
        Related Posts
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.slug} className="h-full">
            <div className="h-full flex flex-col bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:border-orange-color dark:hover:border-orange-color border border-gray-200 dark:border-gray-700 transition-all duration-300">
              {/* Thumbnail if available */}
              {post.frontmatter.thumbnail && (
                <div className="h-48 overflow-hidden relative">
                  {/* Use Next.js Image or simple img if external */}
                  <img
                    src={post.frontmatter.thumbnail}
                    alt={post.frontmatter.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col">
                <h4 className="text-lg font-bold mb-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-gray-900 dark:text-gray-100 hover:text-orange-color transition-colors decoration-0"
                  >
                    {post.frontmatter.title}
                  </Link>
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
                  {format(new Date(post.frontmatter.date), 'MMMM d, yyyy')}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-1">
                  {post.frontmatter.description || post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-orange-color text-sm font-bold hover:underline mt-auto inline-flex items-center"
                >
                  Read more <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
