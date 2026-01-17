'use client';

import { siteConfig } from '@/lib/config/site';

export default function Newsletter() {
  const { newsletter } = siteConfig;

  if (!newsletter || !newsletter.enabled) {
    return null;
  }

  return (
    <div className="mt-8 mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg text-center">
      <h5 className="text-lg font-semibold mb-2">Subscribe to the newsletter</h5>
      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
        Get the latest posts and updates delivered to your inbox.
      </p>
      <form
        action={newsletter.action}
        method="post"
        target="_blank"
        className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
      >
        <input
          type="email"
          name="EMAIL" // Mailchimp standard
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-color bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          placeholder={newsletter.placeholder || 'Email address'}
          aria-label="Email address"
          required
        />
        <button
          className="px-6 py-2 bg-orange-color hover:bg-orange-600 text-white font-medium rounded-md transition-colors"
          type="submit"
        >
          {newsletter.buttonText || 'Subscribe'}
        </button>
      </form>
    </div>
  );
}
