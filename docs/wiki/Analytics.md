# Analytics

Track visitor behavior and site performance.

## Google Analytics

### Setup

1. Create a property in [Google Analytics](https://analytics.google.com/)
2. Get your Measurement ID (starts with `G-`)
3. Add to environment variables:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Analytics is automatically loaded when the ID is set.

---

## Vercel Analytics

Vercel Analytics is included and works automatically when deployed to Vercel.

### Enable/Disable

The Analytics component is already in the layout:

```tsx
// app/(site)/layout.tsx
import { Analytics } from '@vercel/analytics/react';

<Analytics />
```

### View Analytics

Go to your Vercel project → Analytics tab

---

## Custom Event Tracking

Track custom events with Google Analytics:

```typescript
// Track a button click
gtag('event', 'click', {
  event_category: 'engagement',
  event_label: 'download_cv',
});
```

### Creating a Tracking Utility

```typescript
// lib/utils/analytics.ts
export function trackEvent(action: string, category: string, label?: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
}
```

Usage:

```tsx
import { trackEvent } from '@/lib/utils/analytics';

<button onClick={() => trackEvent('download', 'cv', 'pdf')}>
  Download CV
</button>
```

---

## Privacy Considerations

### Cookie Consent

For GDPR compliance, consider adding a cookie consent banner:

1. Only load analytics after consent
2. Provide opt-out option
3. Document data collection in privacy policy

### Disable Analytics

To completely disable analytics:

1. Remove or don't set `NEXT_PUBLIC_GA_ID`
2. Optionally remove `<Analytics />` from layout

---

## Performance Metrics

### Web Vitals

Next.js automatically tracks Core Web Vitals. View in Vercel Analytics:

- **LCP** - Largest Contentful Paint
- **FID** - First Input Delay
- **CLS** - Cumulative Layout Shift

### Lighthouse CI

Ayxfolio includes Lighthouse CI configuration:

```bash
pnpm lhci
```

See `lighthouserc.json` for configuration.
