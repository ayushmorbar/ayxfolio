/**
 * Blog Post Page
 * Displays a single blog post with SEO structured data
 */

import DistillPost from '@/components/blog/DistillPost';
import PostHeader from '@/components/blog/PostHeader';
import RelatedPosts from '@/components/blog/RelatedPosts';
import CopyCode from '@/components/shared/CopyCode';
import Giscus from '@/components/shared/Giscus';
import ImageZoom from '@/components/shared/ImageZoom';
import Mermaid from '@/components/shared/Mermaid';
import Visualizations from '@/components/visualizations/Visualizations';
import { siteConfig } from '@/lib/config/site';
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from '@/lib/content/blog';
import { markdownToHtml } from '@/lib/utils/markdown';
import { generateArticleJSONLD } from '@/lib/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.frontmatter.title} | ${siteConfig.title}`,
    description: post.frontmatter.description || post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug);
  // Convert Markdown to HTML
  const contentHtml = await markdownToHtml(post.content);

  // Distill Layout Handling
  if (post.frontmatter.layout === 'distill') {
    return <DistillPost post={post} contentHtml={contentHtml} />;
  }

  // Standard Layout
  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <PostHeader frontmatter={post.frontmatter} />

      <div className="container mx-auto">
        {/* Client-side effects for Copy Code, Image Zoom, Mermaid, Visualizations */}
        <CopyCode />
        <ImageZoom />
        <Mermaid />
        <Visualizations />

        {/* Content */}
        <div
          className="prose dark:prose-invert max-w-none hover:prose-a:text-orange-color prose-a:transition-colors prose-img:rounded-xl prose-img:shadow-lg prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-blockquote:border-orange-color prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-800 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* Related Posts */}
        {post.frontmatter.related_posts !== false && <RelatedPosts posts={relatedPosts} />}

        {/* Comments */}
        {siteConfig.giscus_repo && <Giscus />}
      </div>
    </article>
  );
}
