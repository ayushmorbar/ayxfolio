# Configuration

Customize Ayxfolio to match your identity.

## Site Configuration

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  // Basic Info
  title: 'Your Name',
  firstName: 'Your',
  lastName: 'Name',
  description: 'Your professional tagline',
  url: 'https://your-domain.com',
  lang: 'en',
  
  // Social Links
  socials: {
    email: 'your.email@domain.com',
    github: 'your-github-username',
    linkedin: 'your-linkedin-username',
    twitter: 'your-twitter-handle',
    scholar: 'your-google-scholar-id',
    orcid: 'your-orcid-id',
    // ... more platforms
  },
  
  // Features
  features: {
    comments: true,     // Giscus comments
    analytics: true,    // Analytics
    newsletter: false,  // Newsletter signup
    search: true,       // Search functionality
  },
};
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SITE_URL` | Your site URL | ✅ |
| `NEXT_PUBLIC_GISCUS_REPO` | Giscus repo (user/repo) | Optional |
| `NEXT_PUBLIC_GISCUS_REPO_ID` | Giscus repo ID | Optional |
| `NEXT_PUBLIC_GISCUS_CATEGORY` | Discussion category | Optional |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | Category ID | Optional |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | Optional |
| `GITHUB_TOKEN` | GitHub API token (rate limits) | Optional |

## Navigation

Edit `components/layout/Header.tsx` to customize navigation:

```typescript
const navItems: NavItem[] = [
  { title: 'about', href: '/', nav: true },
  { title: 'blog', href: '/blog', nav: true },
  { title: 'publications', href: '/publications', nav: true },
  { title: 'projects', href: '/projects', nav: true },
  { title: 'timeline', href: '/timeline', nav: true },
  {
    title: 'more',
    nav: true,
    children: [
      { title: 'cv', href: '/cv' },
      { title: 'talks', href: '/talks' },
      // ... add or remove items
    ],
  },
];
```

## Theme Customization

See **[Theming](Theming.md)** for colors, fonts, and dark mode.

## Next Steps

- **[Content](Content.md)** - Add your content
- **[SEO](SEO.md)** - Optimize for search engines
- **[Deployment](Deployment.md)** - Go live
