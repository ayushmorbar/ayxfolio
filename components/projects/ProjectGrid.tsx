/**
 * Project Grid Component
 * Displays projects in a responsive grid layout
 */

import type { Project } from '@/lib/content/projects';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  grouped?: Record<string, Project[]>;
}

export default function ProjectGrid({ projects, grouped }: ProjectGridProps) {
  if (grouped) {
    const categories = Object.keys(grouped).sort();

    return (
      <div className="mb-12">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
              {category}
            </h2>
            {/* Using Masonry-like grid or simple responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-fr">
              {grouped[category]?.map((project) => (
                <div key={project.slug} className="relative">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-fr">
        {projects.map((project) => (
          <div key={project.slug} className="relative">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
