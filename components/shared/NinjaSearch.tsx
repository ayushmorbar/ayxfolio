'use client';

import { siteConfig } from '@/lib/config/site';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

interface NinjaKeysElement extends HTMLElement {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  open: () => void;
  close: () => void;
  noAutoLoadMdIcons?: boolean;
}

export default function Search() {
  const ninjaHelper = useRef<NinjaKeysElement>(null);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Dynamically import ninja-keys only on client-side to avoid SSR issues
    import('ninja-keys').then(() => {
      setMounted(true);
    });
  }, []);

  const searchData = useMemo(() => {
    const items = [
      {
        id: 'home',
        title: 'Home',
        section: 'Navigation',
        handler: () => router.push('/'),
      },
      {
        id: 'blog',
        title: 'Blog',
        section: 'Navigation',
        handler: () => router.push('/blog'),
      },
      {
        id: 'publications',
        title: 'Publications',
        section: 'Navigation',
        handler: () => router.push('/publications'),
      },
      {
        id: 'projects',
        title: 'Projects',
        section: 'Navigation',
        handler: () => router.push('/projects'),
      },
      {
        id: 'cv',
        title: 'CV',
        section: 'Navigation',
        handler: () => router.push('/cv'),
      },
      // Socials
      ...Object.entries(siteConfig.socials)
        .map(([key, value]) => {
          if (!value) return null;
          const title = key.charAt(0).toUpperCase() + key.slice(1);
          let url = '';
          switch (key) {
            case 'github':
              url = `https://github.com/${value}`;
              break;
            case 'linkedin':
              url = `https://linkedin.com/in/${value}`;
              break;
            case 'twitter':
              url = `https://twitter.com/${value}`;
              break;
            case 'email':
              url = `mailto:${value}`;
              break;
            case 'scholar':
              url = `https://scholar.google.com/citations?user=${value}`;
              break;
          }
          if (!url) return null;

          return {
            id: `social-${key}`,
            title,
            section: 'Social',
            handler: () => window.open(url, '_blank'),
          };
        })
        .filter(Boolean),
    ];

    return items;
  }, [router]);

  useEffect(() => {
    if (ninjaHelper.current) {
      ninjaHelper.current.data = searchData;
    }
  }, [searchData, mounted]);

  // Handle open event from custom button if needed,
  // but NinjaKeys typically attaches own listener to Cmd+K.
  // We might want to keep our custom trigger button in SearchButton.tsx working.

  useEffect(() => {
    const handleOpen = () => {
      if (ninjaHelper.current) ninjaHelper.current.open();
    };
    // Listen to a custom event if we want to trigger from outside
    window.addEventListener('open-ninja-keys', handleOpen);
    return () => window.removeEventListener('open-ninja-keys', handleOpen);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <style jsx global>{`
        ninja-keys {
          --ninja-accent-color: var(--color-orange-color, #f29105);
          --ninja-z-index: 10000;
          --ninja-backdrop-blur: 5px;
          --ninja-font-family: var(--font-roboto);
        }
        :root[data-theme='dark'] ninja-keys {
          --ninja-footer-background: #1c1c1d;
          --ninja-background: #1c1c1d;
          --ninja-secondary-background-color: #2c3237;
          --ninja-text-color: #e0e0e0;
          --ninja-secondary-text-color: #a0a0a0;
          --ninja-selected-background: #2c3237;
        }
      `}</style>

      {/* @ts-expect-error Custom Element */}
      <ninja-keys ref={ninjaHelper} placeholder="Type a command or search..."></ninja-keys>
    </>
  );
}
