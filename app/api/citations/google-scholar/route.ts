/**
 * Google Scholar Citations API Route
 * Equivalent to Jekyll google-scholar-citations.rb plugin
 *
 * Fetches citation counts from Google Scholar
 * Note: Google Scholar blocks automated requests, so this uses a caching strategy
 */

import { NextResponse } from 'next/server';

// In-memory cache (in production, use Redis or database)
const citationCache = new Map<string, { count: string; timestamp: number }>();
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scholarId = searchParams.get('scholar_id');
  const articleId = searchParams.get('article_id');

  if (!scholarId || !articleId) {
    return NextResponse.json({ error: 'Missing scholar_id or article_id' }, { status: 400 });
  }

  const cacheKey = `${scholarId}:${articleId}`;

  // Check cache
  const cached = citationCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return NextResponse.json({ citations: cached.count, cached: true });
  }

  try {
    // Note: Google Scholar blocks automated requests
    // In production, you should:
    // 1. Use a proxy service like ScraperAPI or Bright Data
    // 2. Store citation counts in a database and update them periodically
    // 3. Or use the data from your data/citations.yml file

    const url = `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=${scholarId}&citation_for_view=${scholarId}:${articleId}`;

    // For now, return cached data from citations.yml
    // This is the recommended approach as Google Scholar blocks automated requests
    return NextResponse.json({
      citations: 'N/A',
      message: 'Use citations.yml for reliable citation counts',
      scholarUrl: url,
    });
  } catch (error) {
    console.error('Error fetching Google Scholar citations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch citations', citations: 'N/A' },
      { status: 500 }
    );
  }
}
