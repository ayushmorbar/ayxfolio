/**
 * InspireHEP Citations API Route
 * Equivalent to Jekyll inspirehep-citations.rb plugin
 *
 * Fetches citation counts from InspireHEP API
 */

import { numberToHuman } from '@/lib/utils/text';
import { NextResponse } from 'next/server';

// In-memory cache
const citationCache = new Map<string, { count: string; timestamp: number }>();
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const recid = searchParams.get('recid');

  if (!recid) {
    return NextResponse.json({ error: 'Missing recid parameter' }, { status: 400 });
  }

  // Check cache
  const cached = citationCache.get(recid);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return NextResponse.json({ citations: cached.count, cached: true });
  }

  try {
    const apiUrl = `https://inspirehep.net/api/literature/?fields=citation_count&q=recid:${recid}`;

    const response = await fetch(apiUrl, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Ayxfolio/1.0',
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`InspireHEP API error: ${response.status}`);
    }

    const data = await response.json();

    // Extract citation count
    const citationCount = data?.hits?.hits?.[0]?.metadata?.citation_count ?? 0;
    const formatted = numberToHuman(citationCount);

    // Cache the result
    citationCache.set(recid, { count: formatted, timestamp: Date.now() });

    return NextResponse.json({
      citations: formatted,
      raw: citationCount,
      cached: false,
    });
  } catch (error) {
    console.error('Error fetching InspireHEP citations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch citations', citations: 'N/A' },
      { status: 500 }
    );
  }
}
