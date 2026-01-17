import PostCard from '@/components/blog/PostCard';
import { siteConfig } from '@/lib/config/site';
import { getAllYears, getPostsByYear } from '@/lib/content/blog';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface YearPageProps {
  params: Promise<{ year: string }>;
}

export async function generateStaticParams() {
  const years = getAllYears();
  return years.map((year) => ({ year }));
}

export async function generateMetadata({ params }: YearPageProps): Promise<Metadata> {
  const { year } = await params;
  return {
    title: `Archive: ${year} | ${siteConfig.title}`,
    description: `Blog posts from ${year}`,
  };
}

export default async function YearPage({ params }: YearPageProps) {
  const { year } = await params;
  const posts = getPostsByYear(year);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <div className="header-bar">
        <h1>{year}</h1>
        <p className="desc">Archive</p>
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
