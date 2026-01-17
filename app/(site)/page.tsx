import { LatestPostsSection } from '@/components/home/LatestPostsSection';
import { NewsSection } from '@/components/home/NewsSection';
import { ProfileSection } from '@/components/home/ProfileSection';
import { SelectedPapersSection } from '@/components/home/SelectedPapersSection';
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: siteConfig.description,
};

/**
 * Homepage - About page
 * Refactored to atomic server components (2026 Modernization)
 */
export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <ProfileSection />
      <NewsSection limit={5} />
      <LatestPostsSection limit={3} />
      <SelectedPapersSection />
    </div>
  );
}
