/**
 * Blog Listing Page
 * Displays all blog posts with pagination
 */

import Pagination from '@/components/blog/Pagination';
import PostCard from '@/components/blog/PostCard';
import { siteConfig } from '@/lib/config/site';
import { getAllCategories, getAllPosts, getAllTags } from '@/lib/content/blog';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: `Blog | ${siteConfig.title}`,
  description: `Blog posts by ${siteConfig.firstName} ${siteConfig.lastName}`,
};

const POSTS_PER_PAGE = 10;

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const categories = getAllCategories();

  // Separate featured posts
  const featuredPosts = posts.filter((p) => p.frontmatter.featured);
  const regularPosts = posts.filter((p) => !p.frontmatter.featured);

  const currentPage = 1;
  const totalPages = Math.ceil(regularPosts.length / POSTS_PER_PAGE);
  const displayPosts = regularPosts.slice(0, POSTS_PER_PAGE);

  // Grid column logic matching al-folio
  const isEven = featuredPosts.length % 2 === 0;
  const gridCols = featuredPosts.length <= 2 || isEven ? 2 : 3;

  return (
    <>
      {/* Blog Header with name and description from config */}
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">
          {siteConfig.blog.name}
        </h1>
        <h2 className="text-lg text-gray-600 dark:text-gray-300">{siteConfig.blog.description}</h2>
      </div>

      {/* Tag/Category List */}
      <div className="container mx-auto px-4 max-w-4xl text-center mb-12">
        <ul className="inline-flex flex-wrap justify-center gap-4 text-sm font-sans">
          {categories.map((category) => (
            <li key={category}>
              <a
                href={`/blog/category/${category}`}
                className="inline-flex items-center px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full hover:border-orange-color hover:text-orange-color transition-colors"
              >
                <i className="fa-solid fa-tag fa-sm mr-2 opacity-70" /> {category}
              </a>
            </li>
          ))}
          {tags.map((tag) => (
            <li key={tag}>
              <a
                href={`/blog/tag/${tag}`}
                className="inline-flex items-center px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full hover:border-orange-color hover:text-orange-color transition-colors"
              >
                <i className="fa-solid fa-hashtag fa-sm mr-2 opacity-70" /> {tag}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Featured Posts Section - al-folio style pinned cards */}
      {featuredPosts.length > 0 && (
        <div className="container mx-auto px-4 max-w-6xl mb-12">
          <div className={`grid grid-cols-1 md:grid-cols-${gridCols} gap-6`}>
            {featuredPosts.map((post) => (
              <div key={post.slug} className="mb-4">
                <Link href={`/blog/${post.slug}`} className="block h-full no-underline group">
                  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 h-full hover:shadow-lg hover:border-orange-color dark:hover:border-orange-color transition-all duration-300 relative">
                    <div className="absolute top-4 right-4">
                      <i className="fa-solid fa-thumbtack fa-xs text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-100 group-hover:text-orange-color transition-colors lowercase">
                      {post.frontmatter.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                      {post.frontmatter.description || post.excerpt}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-auto flex items-center">
                      {post.readingTime} min read &nbsp;·&nbsp;
                      <i className="fa-solid fa-calendar fa-sm mx-1" />{' '}
                      {new Date(post.frontmatter.date).getFullYear()}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <hr className="border-gray-200 dark:border-gray-700 my-12" />
        </div>
      )}

      <div className="container mx-auto px-4 max-w-4xl">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {displayPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>

        <div className="mt-12">
          <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
        </div>
      </div>
    </>
  );
}
