/**
 * Projects Page
 * Displays all projects in a grid layout
 */

import ProjectGrid from '@/components/projects/ProjectGrid';
import { siteConfig } from '@/lib/config/site';
import { getAllProjects, getProjectsGroupedByCategory } from '@/lib/content/projects';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.title}`,
  description: `Projects by ${siteConfig.firstName} ${siteConfig.lastName}`,
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const grouped = getProjectsGroupedByCategory();
  const hasCategories = Object.keys(grouped).length > 1;

  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">Projects</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          A collection of projects I&apos;ve worked on
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        {hasCategories ? (
          <ProjectGrid projects={projects} grouped={grouped} />
        ) : (
          <ProjectGrid projects={projects} />
        )}
      </div>
    </>
  );
}
