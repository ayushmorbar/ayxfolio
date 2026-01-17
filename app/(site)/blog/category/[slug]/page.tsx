import PostCard from '@/components/blog/PostCard';
import { siteConfig } from '@/lib/config/site';
import { getAllCategories, getPostsByCategory } from '@/lib/content/blog';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({ slug: cat }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedCat = decodeURIComponent(slug);
  return {
    title: `Category: ${decodedCat} | ${siteConfig.title}`,
    description: `Blog posts in category ${decodedCat}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const decodedCat = decodeURIComponent(slug);
  const posts = getPostsByCategory(decodedCat);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <div className="header-bar">
        <h1>Category: {decodedCat}</h1>
        <p className="desc">{posts.length} posts</p>
      </div>

      <div className="container">
        <ul className="post-list">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
      </div>
    </>
  );
}
