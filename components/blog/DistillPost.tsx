'use client';
import '@/lib/distill/distill.css';

import CopyCode from '@/components/shared/CopyCode';
import ImageZoom from '@/components/shared/ImageZoom';
import Mermaid from '@/components/shared/Mermaid';
import Visualizations from '@/components/visualizations/Visualizations';

import type { Post } from '@/lib/content/blog';
import Script from 'next/script';

interface DistillPostProps {
  post: Post;
  contentHtml: string;
}

import { useEffect } from 'react';

export default function DistillPost({ post, contentHtml }: DistillPostProps) {
  useEffect(() => {
    // Dynamically import Distill init to avoid SSR HTMLElement issues
    import('@/lib/distill/init').then(({ initDistill, processPage }) => {
      initDistill();
      processPage();
    });
  }, [contentHtml]); // Re-run if content changes

  const { frontmatter } = post;

  // Construct front matter JSON for Distill
  const distillMetadata = {
    title: frontmatter.title,
    description: frontmatter.description,
    published:
      typeof frontmatter.date === 'string'
        ? frontmatter.date
        : new Date(frontmatter.date).toDateString(),
    // Transform authors if structure matches expected
    authors: frontmatter.authors
      ? frontmatter.authors.map(
          (
            a:
              | { name?: string; url?: string; affiliations?: { name?: string; url?: string } }
              | string
          ) => ({
            author: typeof a === 'string' ? a : a.name || '', // Support simple strings or objects
            authorURL: (typeof a !== 'string' && a.url) || '#',
            affiliations: [
              {
                name: (typeof a !== 'string' && a.affiliations?.name) || '',
                url: (typeof a !== 'string' && a.affiliations?.url) || '',
              },
            ],
          })
        )
      : [],
    katex: {
      delimiters: [
        { left: '$', right: '$', display: false },
        { left: '$$', right: '$$', display: true },
      ],
    },
  };

  return (
    <div className="distill-layout">
      <d-front-matter>
        <script type="text/json">{JSON.stringify(distillMetadata)}</script>
      </d-front-matter>

      {/* Custom Styles from Frontmatter */}
      {frontmatter._styles && <style dangerouslySetInnerHTML={{ __html: frontmatter._styles }} />}

      <div className="post distill">
        {/* Client-side effects for Distill posts */}
        <Mermaid />
        <Visualizations />
        <CopyCode />
        <ImageZoom />

        <d-title>
          <h1>{frontmatter.title}</h1>
          <p>{frontmatter.description}</p>
        </d-title>

        {frontmatter.authors && <d-byline></d-byline>}

        <d-article>
          {/* Table of Contents */}
          {Array.isArray(frontmatter.toc) && frontmatter.toc.length > 0 && (
            <d-contents>
              <nav className="l-text figcaption">
                <h3>Contents</h3>
                {frontmatter.toc.map((section) => (
                  <div key={section.name}>
                    <div>
                      <a href={`#${section.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        {section.name}
                      </a>
                    </div>
                    {section.subsections && (
                      <ul>
                        {section.subsections.map((sub) => (
                          <li key={sub.name}>
                            <a href={`#${sub.name.toLowerCase().replace(/\s+/g, '-')}`}>
                              {sub.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </nav>
            </d-contents>
          )}

          {/* Dangerously Set Inner HTML for the content because Distill modifies it */}
          <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </d-article>

        <d-appendix>
          <d-footnote-list></d-footnote-list>
          <d-citation-list></d-citation-list>
        </d-appendix>

        {frontmatter.bibliography && (
          <d-bibliography src={`/assets/bibliography/${frontmatter.bibliography}`}></d-bibliography>
        )}
      </div>

      {/* Distill Scripts - Legacy scripts replaced by lib/distill implementation */}
      {/* <div /> */}

      {/* Conditional Scripts */}
      {frontmatter.tikzjax && (
        <Script src="https://tikzjax.com/v1/tikzjax.js" strategy="lazyOnload" />
      )}
      {frontmatter.typograms && <Script src="/assets/js/typograms.js" strategy="lazyOnload" />}
    </div>
  );
}
