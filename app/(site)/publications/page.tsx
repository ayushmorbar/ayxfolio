/**
 * Publications Page
 * Displays all publications from BibTeX, grouped by year
 */

import { getAllPublications, loadPublications } from '@/lib/bibtex/publications';
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';
import PublicationsClient from './PublicationsClient';

export const metadata: Metadata = {
  title: `Publications | ${siteConfig.title}`,
  description: `Academic publications by ${siteConfig.firstName} ${siteConfig.lastName}`,
};

export default function PublicationsPage() {
  // Load publications at build time (server component)
  const publications = loadPublications();
  const groups = getAllPublications();

  return <PublicationsClient publications={publications} initialGroups={groups} />;
}
