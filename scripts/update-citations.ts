import * as cheerio from 'cheerio';
import fs from 'fs';
import yaml from 'js-yaml';
import path from 'path';
import { siteConfig } from '../lib/config/site';

const OUTPUT_FILE = path.join(process.cwd(), 'content', '_data', 'citations.yml');
const _CACHE_FILE = path.join(process.cwd(), 'content', '_data', 'citations.json');

interface CitationData {
  metadata: {
    last_updated: string;
  };
  papers: Record<
    string,
    {
      title: string;
      year: string;
      citations: number;
    }
  >;
}

async function fetchCitations() {
  const scholarId = siteConfig.socials.scholar;

  if (!scholarId) {
    console.error('Error: No Scholar ID found in siteConfig.socials.scholar');
    process.exit(1);
  }

  console.log(`Fetching citations for Scholar ID: ${scholarId}`);

  // Check last updated
  const today = new Date().toISOString().split('T')[0];
  if (fs.existsSync(OUTPUT_FILE)) {
    try {
      const existing = yaml.load(fs.readFileSync(OUTPUT_FILE, 'utf8')) as CitationData;
      if (existing?.metadata?.last_updated === today) {
        console.log('Citations already updated today. Skipping.');
        return;
      }
    } catch {
      // Ignore error
    }
  }

  // Fetch profile with 100 papers
  const url = `https://scholar.google.com/citations?user=${scholarId}&hl=en&cstart=0&pagesize=100`;

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const papers: Record<
      string,
      {
        title: string;
        year: string;
        citations: number;
      }
    > = {};

    // Parse publications
    $('.gsc_a_tr').each((_, element) => {
      const titleEl = $(element).find('.gsc_a_at');
      const title = titleEl.text();
      const href = titleEl.attr('href');
      // Extract pub_id from href (e.g., /citations?view_op=view_citation&...&citation_for_view=USER_ID:PUB_ID)
      const pubIdMatch = href?.match(/citation_for_view=[^:]+:([^&]+)/);
      const pubId = pubIdMatch ? pubIdMatch[1] : null;

      const year = $(element).find('.gsc_a_y').text().trim() || 'Unknown';
      const citations = parseInt($(element).find('.gsc_a_c').text().trim()) || 0;

      if (pubId) {
        papers[pubId] = {
          title,
          year,
          citations,
        };
        console.log(`Found: ${title} (${year}) - Citations: ${citations}`);
      }
    });

    if (Object.keys(papers).length === 0) {
      console.warn(
        'Warning: No papers found. Google might be blocking the request or the ID is incorrect.'
      );
    }

    const data: CitationData = {
      metadata: { last_updated: today ?? '' },
      papers,
    };

    // Ensure directory exists
    const dir = path.dirname(OUTPUT_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(OUTPUT_FILE, yaml.dump(data));
    console.log(`Successfully saved citation data to ${OUTPUT_FILE}`);
  } catch (error) {
    console.error('Error fetching citations:', error);
    process.exit(1);
  }
}

fetchCitations();
