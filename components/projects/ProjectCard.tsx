/**
 * Project Card Component
 * Displays a project in the grid
 */

import type { Project } from '@/lib/content/projects';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  layout?: 'grid' | 'horizontal';
}

export default function ProjectCard({ project, layout = 'grid' }: ProjectCardProps) {
  const { slug, frontmatter } = project;
  const { title, description, img, img_alt, redirect, github } = frontmatter;

  const href = redirect || `/projects/${slug}`;
  const isExternal = redirect && (redirect.startsWith('http') || redirect.startsWith('//'));

  // Helper to resolve image path
  const resolveImagePath = (src: string) => {
    if (src.startsWith('http') || src.startsWith('//')) return src;
    if (src.startsWith('/')) return src;
    if (src.startsWith('assets/')) return `/${src}`;
    return `/img/${src}`;
  };

  const imgSrc = img ? resolveImagePath(img) : null;

  const CardContent = () => {
    if (layout === 'horizontal') {
      return (
        <div className="flex flex-col md:flex-row bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
          {imgSrc && (
            <div className="md:w-1/2 relative min-h-[200px] md:min-h-full">
              <Image
                src={imgSrc}
                fill
                className="absolute inset-0 w-full h-full object-cover"
                alt={img_alt || title}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          )}
          <div className={`${img ? 'md:w-1/2' : 'w-full'} p-6 flex flex-col justify-center`}>
            <div className="flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100">{title}</h3>
              {description && (
                <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
              )}
              {github && (
                <div className="mt-auto">
                  <span
                    className="inline-flex items-center text-gray-500 hover:text-orange-color transition-colors"
                    title="Code Repository"
                  >
                    <i className="fa-brands fa-github text-xl mr-2"></i> GitHub
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Grid layout (default)
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg hover:border-orange-color dark:hover:border-orange-color transition-all duration-300 h-full flex flex-col group">
        {imgSrc && (
          <div className="aspect-w-16 aspect-h-9 w-full h-48 overflow-hidden relative">
            <Image
              src={imgSrc}
              fill
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              alt={img_alt || title}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
        <div className="p-5 flex-1 flex flex-col relative">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100 group-hover:text-orange-color transition-colors">
              {title}
            </h3>
          </div>
          {description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">{description}</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`project-card ${layout === 'grid' ? 'h-full' : 'w-full mb-8'}`}>
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full no-underline"
        >
          <CardContent />
        </a>
      ) : (
        <Link href={href} className="block h-full no-underline">
          <CardContent />
        </Link>
      )}
      {layout === 'grid' && github && (
        <a
          href={`https://github.com/${github}`}
          className="absolute top-3 right-3 z-10 text-white drop-shadow-md hover:text-orange-color transition-colors bg-black/30 p-1.5 rounded-full backdrop-blur-sm"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on GitHub"
          onClick={(e) => e.stopPropagation()}
        >
          <i className="fa-brands fa-github text-xl block" />
        </a>
      )}
    </div>
  );
}
