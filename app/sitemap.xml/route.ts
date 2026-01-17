/**
 * Sitemap Route Handler
 * Generates an XML sitemap for SEO
 */

import { siteConfig } from '@/lib/config/site';
import { getAllPosts } from '@/lib/content/blog';
import { getAllProjects } from '@/lib/content/projects';

interface SitemapPage {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
}

export async function GET() {
  const baseUrl = siteConfig.url;
  const posts = getAllPosts();
  const projects = getAllProjects();

  // Static pages
  const staticPages: SitemapPage[] = [
    { url: '', priority: '1.0', changefreq: 'weekly' },
    { url: '/blog', priority: '0.9', changefreq: 'daily' },
    { url: '/publications', priority: '0.9', changefreq: 'monthly' },
    { url: '/projects', priority: '0.8', changefreq: 'monthly' },
    { url: '/cv', priority: '0.7', changefreq: 'monthly' },
    { url: '/repositories', priority: '0.6', changefreq: 'weekly' },
    { url: '/people', priority: '0.7', changefreq: 'monthly' },
    { url: '/books', priority: '0.7', changefreq: 'monthly' },
    { url: '/teaching', priority: '0.6', changefreq: 'monthly' },
  ];

  // Dynamic pages: blog posts
  const postPages: SitemapPage[] = posts.map((post) => ({
    url: `/blog/${post.slug}`,
    lastmod: post.frontmatter.date,
    priority: '0.7',
    changefreq: 'yearly',
  }));

  // Dynamic pages: projects
  const projectPages: SitemapPage[] = projects.map((project) => ({
    url: `/projects/${project.slug}`,
    priority: '0.6',
    changefreq: 'yearly',
  }));

  const allPages: SitemapPage[] = [...staticPages, ...postPages, ...projectPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ''}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
