import PostCard from '@/components/blog/PostCard';
import { siteConfig } from '@/lib/config/site';
import { getAllTags, getPostsByTag } from '@/lib/content/blog';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface TagPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({ slug: tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedTag = decodeURIComponent(slug);
  return {
    title: `Tag: ${decodedTag} | ${siteConfig.title}`,
    description: `Blog posts tagged with ${decodedTag}`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { slug } = await params;
  const decodedTag = decodeURIComponent(slug);
  const posts = getPostsByTag(decodedTag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <div className="header-bar">
        <h1>Tag: {decodedTag}</h1>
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
