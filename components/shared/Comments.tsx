'use client';

/**
 * Giscus Comments Component
 * GitHub discussions-powered comments
 */

import { siteConfig } from '@/lib/config/site';
import { useTheme } from '@/lib/theme/context';
import { useEffect, useRef } from 'react';

interface CommentsProps {
  className?: string;
}

export default function Comments({ className = '' }: CommentsProps) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const giscus = siteConfig.giscus;
    if (!giscus?.repo) {
      return;
    }

    // Remove existing giscus iframe if present
    const container = containerRef.current;
    if (!container) return;

    const existingIframe = container.querySelector('iframe.giscus-frame');
    if (existingIframe) {
      existingIframe.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';

    script.setAttribute('data-repo', giscus.repo);
    script.setAttribute('data-repo-id', giscus.repoId || '');
    script.setAttribute('data-category', giscus.category || 'General');
    script.setAttribute('data-category-id', giscus.categoryId || '');
    script.setAttribute('data-mapping', giscus.mapping || 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', giscus.inputPosition || 'bottom');
    script.setAttribute('data-theme', resolvedTheme === 'dark' ? 'dark' : 'light');
    script.setAttribute('data-lang', 'en');
    script.setAttribute('data-loading', 'lazy');

    container.appendChild(script);

    return () => {
      script.remove();
    };
  }, [resolvedTheme]);

  // Update theme when it changes
  useEffect(() => {
    const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
    if (iframe) {
      iframe.contentWindow?.postMessage(
        {
          giscus: {
            setConfig: {
              theme: resolvedTheme === 'dark' ? 'dark' : 'light',
            },
          },
        },
        'https://giscus.app'
      );
    }
  }, [resolvedTheme]);

  if (!siteConfig.giscus?.repo) {
    return null;
  }

  return (
    <div className={`giscus-comments ${className}`} ref={containerRef}>
      {/* Giscus will inject here */}
    </div>
  );
}
