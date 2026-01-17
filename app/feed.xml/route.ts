/**
 * RSS Feed Route Handler
 * Generates an RSS 2.0 feed for blog posts
 */

import { siteConfig } from '@/lib/config/site';
import { getAllPosts } from '@/lib/content/blog';
import { getAllNews } from '@/lib/content/news';

export async function GET() {
  const posts = getAllPosts();
  const news = getAllNews();
  const baseUrl = siteConfig.url;

  // Combine posts and news
  const allContent = [
    ...posts.map((post) => ({
      ...post,
      type: 'blog',
      url: `${baseUrl}/blog/${post.slug}`,
      date: new Date(post.frontmatter.date),
      title: post.frontmatter.title,
      description: post.excerpt || post.frontmatter.description || '',
    })),
    ...news.map((item) => ({
      ...item,
      type: 'news',
      url: `${baseUrl}/news/${item.slug}`,
      date: new Date(item.frontmatter.date),
      title: item.content.split('\n')[0] || 'Announcement',
      description: item.content,
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const rssItems = allContent
    .slice(0, 20) // Limit to 20 most recent items
    .map((item) => {
      const pubDate = item.date.toUTCString();

      return `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${item.description}]]></description>
      <category>${item.type}</category>
    </item>`;
    })
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${siteConfig.title}]]></title>
    <link>${baseUrl}</link>
    <description><![CDATA[${siteConfig.description}]]></description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
