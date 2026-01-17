/**
 * Analytics Providers
 * Unified analytics integration for ayxfolio
 * Supports: Google Analytics, Cronitor, OpenPanel
 */

'use client';

import Script from 'next/script';

// Types for analytics config
interface AnalyticsProps {
  gaId?: string;
  cronitorId?: string;
  openPanelId?: string;
}

/**
 * Google Analytics 4 Component
 * Equivalent to al-folio's google-analytics-setup.js
 */
export function GoogleAnalytics({ gaId }: { gaId: string }) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}

/**
 * Cronitor RUM Component
 * Equivalent to al-folio's cronitor-analytics-setup.js
 */
export function CronitorAnalytics({ cronitorId }: { cronitorId: string }) {
  return (
    <Script id="cronitor-rum" strategy="afterInteractive">
      {`
        window.cronitor = window.cronitor || function() { 
          (window.cronitor.q = window.cronitor.q || []).push(arguments); 
        };
        cronitor('config', { clientKey: '${cronitorId}' });
      `}
    </Script>
  );
}

/**
 * OpenPanel Analytics Component
 * Equivalent to al-folio's open-panel-analytics-setup.js
 */
export function OpenPanelAnalytics({ openPanelId }: { openPanelId: string }) {
  return (
    <Script id="openpanel-analytics" strategy="afterInteractive">
      {`
        window.op = window.op || function(...args) { 
          (window.op.q = window.op.q || []).push(args); 
        };
        window.op('init', { clientId: '${openPanelId}', trackScreenViews: true });
      `}
    </Script>
  );
}

/**
 * Unified Analytics Provider
 * Include in layout.tsx to enable all configured analytics
 */
export function Analytics({ gaId, cronitorId, openPanelId }: AnalyticsProps) {
  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {cronitorId && <CronitorAnalytics cronitorId={cronitorId} />}
      {openPanelId && <OpenPanelAnalytics openPanelId={openPanelId} />}
    </>
  );
}
