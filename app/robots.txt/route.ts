/**
 * Robots.txt Route Handler
 * Generates robots.txt for search engine crawlers
 */

import { siteConfig } from '@/lib/config/site';

export async function GET() {
  const baseUrl = siteConfig.url;

  const robots = `# robots.txt for ${siteConfig.title}
# https://www.robotstxt.org/robotstxt.html

User-agent: *
Allow: /

# Sitemap location
Sitemap: ${baseUrl}/sitemap.xml

# Disallow admin/private areas (none in this static site)
# Disallow: /admin/

# Crawl-delay (optional, be kind to crawlers)
# Crawl-delay: 1
`;

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
