'use client';

import { siteConfig } from '@/lib/config/site';
import { CDN_URLS } from '@/lib/constants/urls';
import { useTheme } from '@/lib/theme/context';
import { useEffect, useRef } from 'react';

/**
 * Giscus Comments Component
 * Embeds GitHub Discussions as comments
 *
 * @requires siteConfig.giscus to be configured in lib/config/site.ts
 */
export default function Giscus() {
  const { resolvedTheme } = useTheme();
  const mounted = useRef(false);

  // Early return if Giscus is not configured
  const giscusConfig = siteConfig.giscus;
  if (!giscusConfig?.repo || !giscusConfig?.repoId) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        'Giscus is not configured. Please set giscus config in lib/config/site.ts or environment variables.'
      );
    }
    return null;
  }

  useEffect(() => {
    if (mounted.current || !giscusConfig) return;
    mounted.current = true;

    const script = document.createElement('script');
    script.src = CDN_URLS.GISCUS_SCRIPT;
    script.setAttribute('data-repo', giscusConfig.repo);
    script.setAttribute('data-repo-id', giscusConfig.repoId);
    script.setAttribute('data-category', giscusConfig.category);
    script.setAttribute('data-category-id', giscusConfig.categoryId);
    script.setAttribute('data-mapping', giscusConfig.mapping);
    script.setAttribute('data-strict', giscusConfig.strict ? '1' : '0');
    script.setAttribute('data-reactions-enabled', giscusConfig.reactionsEnabled ? '1' : '0');
    script.setAttribute('data-emit-metadata', giscusConfig.emitMetadata ? '1' : '0');
    script.setAttribute('data-input-position', giscusConfig.inputPosition);
    script.setAttribute('data-theme', giscusConfig.theme.light);
    script.setAttribute('data-lang', giscusConfig.lang);
    script.crossOrigin = 'anonymous';
    script.async = true;

    const commentsDiv = document.getElementById('giscus-container');
    if (commentsDiv) {
      commentsDiv.appendChild(script);
    }
  }, [giscusConfig]);

  // Update theme dynamically
  useEffect(() => {
    if (!giscusConfig) return;

    const giscusTheme = resolvedTheme === 'dark' ? giscusConfig.theme.dark : giscusConfig.theme.light;

    const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
    if (!iframe) return;

    iframe.contentWindow?.postMessage(
      {
        giscus: {
          setConfig: {
            theme: giscusTheme,
          },
        },
      },
      CDN_URLS.GISCUS_ORIGIN
    );
  }, [resolvedTheme, giscusConfig]);

  return (
    <div className="mt-10 pt-10 border-t border-gray-200 dark:border-gray-700">
      <div id="giscus-container" />
    </div>
  );
}
