import Footer from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import BackToTop from '@/components/shared/BackToTop';
import { getDisplayName, siteConfig } from '@/lib/config/site';
import { ThemeProvider } from '@/lib/theme/context';
import type { Metadata, Viewport } from 'next';
import { Roboto } from 'next/font/google';
import type { ReactNode } from 'react';

import '@/styles/tailwind.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';
import { Analytics } from '@vercel/analytics/react';
import 'katex/dist/katex.min.css';

const roboto = Roboto({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1c1d' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: getDisplayName(),
    template: `%s | ${getDisplayName()}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: `${siteConfig.firstName} ${siteConfig.lastName}` }],
  creator: `${siteConfig.firstName} ${siteConfig.lastName}`,
  openGraph: {
    type: 'website',
    locale: siteConfig.lang,
    url: siteConfig.url,
    title: getDisplayName(),
    description: siteConfig.description,
    siteName: getDisplayName(),
  },
  twitter: {
    card: 'summary_large_image',
    title: getDisplayName(),
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
    types: {
      'application/rss+xml': `${siteConfig.url}/feed.xml`,
    },
  },
};

interface SiteLayoutProps {
  children: ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  // Determine body classes based on config
  const bodyClasses = [
    roboto.variable,
    siteConfig.navbarFixed ? 'pt-[56px]' : '', // Add padding top if fixed nav
    'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen flex flex-col',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <html lang={siteConfig.lang} suppressHydrationWarning>
      <head>
        {/* Inline theme script to prevent FOUC */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var resolved = 'light';
                  if (theme === 'dark') {
                    resolved = 'dark';
                  } else if (theme === 'system') {
                    resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  } else {
                    // Default to light if 'light' or no value
                    resolved = 'light';
                    theme = 'light';
                  }
                  document.documentElement.setAttribute('data-theme', resolved);
                  document.documentElement.setAttribute('data-theme-setting', theme);
                  document.documentElement.style.setProperty('color-scheme', resolved);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={bodyClasses}>
        <ThemeProvider>
          <Header />
          <main className="flex-1 w-full" role="main">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
