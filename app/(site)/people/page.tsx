/**
 * Profiles Page
 * Displays team/group member profiles
 * Matches al-folio profiles.liquid layout with align, more_info, image_circular support
 */

import { siteConfig } from '@/lib/config/site';
import { getAllPeople } from '@/lib/content/people';
import { markdownToHtml } from '@/lib/utils/markdown';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `People | ${siteConfig.title}`,
  description: 'Team and collaborators',
};

export default async function ProfilesPage() {
  const profilesData = getAllPeople();

  // Process markdown content for each profile
  const profiles = await Promise.all(
    profilesData.map(async (profile) => {
      let contentHtml = '';
      if (profile.content && !profile.content.endsWith('.md')) {
        contentHtml = await markdownToHtml(profile.content);
      }
      return {
        ...profile,
        contentHtml,
      };
    })
  );

  return (
    <>
      <div className="border-b border-gray-200 dark:border-gray-700 text-center py-8 mb-8 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-4xl md:text-5xl font-light text-orange-color mb-2">People</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Meet our team and collaborators</p>
      </div>

      <div className="container mx-auto px-4 max-w-5xl py-8">
        {profiles.map((profile, index) => {
          const isRight = profile.align === 'right';
          const isCircular = profile.image_circular ?? false;

          return (
            <div key={index} className="mb-12">
              <div
                className={`flex flex-col md:flex-row gap-8 ${isRight ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Profile Image Column */}
                <div className="md:w-1/3 flex flex-col items-center">
                  {profile.image && (
                    <figure className="mb-4">
                      <img
                        src={profile.image}
                        alt={profile.name}
                        className={`max-w-[200px] w-full h-[200px] object-cover shadow-sm ${isCircular ? 'rounded-full' : 'rounded-lg'}`}
                      />
                    </figure>
                  )}
                  {/* More Info (address) */}
                  {profile.more_info && (
                    <div
                      className="text-sm text-gray-500 dark:text-gray-400 text-center prose dark:prose-invert max-w-none"
                      dangerouslySetInnerHTML={{ __html: profile.more_info }}
                    />
                  )}
                </div>

                {/* Profile Content Column */}
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                    {profile.name}
                  </h3>
                  {profile.position && (
                    <p className="text-gray-500 dark:text-gray-400 font-medium mb-3">
                      {profile.position}
                    </p>
                  )}
                  {profile.description && (
                    <p className="text-gray-700 dark:text-gray-300 mb-4">{profile.description}</p>
                  )}
                  {profile.contentHtml && (
                    <div
                      className="prose dark:prose-invert max-w-none mb-4 text-gray-600 dark:text-gray-300"
                      dangerouslySetInnerHTML={{ __html: profile.contentHtml }}
                    />
                  )}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {profile.email && (
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color transition-colors"
                      >
                        <i className="ti ti-mail mr-2" /> Email
                      </a>
                    )}
                    {profile.website && (
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Website"
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color transition-colors"
                      >
                        <i className="ti ti-world mr-2" /> Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {index < profiles.length - 1 && (
                <hr className="my-12 border-gray-200 dark:border-gray-700" />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
