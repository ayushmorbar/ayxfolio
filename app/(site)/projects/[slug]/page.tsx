/**
 * Project Detail Page
 * Displays a single project with full content
 */

import { siteConfig } from '@/lib/config/site';
import { getAllProjectSlugs, getProjectBySlug } from '@/lib/content/projects';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.frontmatter.title} | ${siteConfig.title}`,
    description: project.frontmatter.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { title, description, img, img_alt, github } = project.frontmatter;

  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12 border-b border-gray-200 dark:border-gray-700 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          {title}
        </h1>
        {description && (
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>

      <div className="space-y-8">
        {img && (
          <div className="w-full rounded-xl overflow-hidden shadow-lg mb-8">
            <img
              src={img.startsWith('/') ? img : `/img/${img}`}
              alt={img_alt || title}
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {github && (
          <div className="flex justify-center mb-8">
            <a
              href={`https://github.com/${github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gray-900 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              <i className="fa-brands fa-github mr-2 text-xl" /> View on GitHub
            </a>
          </div>
        )}

        <div
          className="prose dark:prose-invert max-w-none hover:prose-a:text-orange-color prose-a:transition-colors prose-img:rounded-lg"
          dangerouslySetInnerHTML={{ __html: project.content }}
        />
      </div>
    </article>
  );
}
