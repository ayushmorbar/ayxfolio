# Customization Guide

Complete guide to customizing your Ayxfolio portfolio.

---

## Table of Contents

1. [Colors & Theming](#colors--theming)
2. [Typography](#typography)
3. [Layout & Navigation](#layout--navigation)
4. [Content Types](#content-types)
5. [Components](#components)
6. [Advanced](#advanced)

---

## Colors & Theming

### Customize Primary Color

Edit `styles/tailwind.css`:

```css
@theme {
  --color-orange-color: #f38630; /* Your brand color */
  --color-orange-color-dark: #e07b20; /* Darker variant */
}
```

### Dark Mode Colors

Customize dark mode palette:

```css
@theme {
  --color-gray-900: #1c1c1d; /* Dark background */
  --color-gray-800: #2d2d30; /* Card backgrounds */
  --color-gray-100: #f5f5f7; /* Light text */
}
```

### Theme Toggle Behavior

Edit `lib/config/site.ts`:

```typescript
// Default theme on first visit
const defaultTheme = 'light'; // or 'dark' or 'system'
```

---

## Typography

### Change Font Family

Edit `app/(site)/layout.tsx`:

```typescript
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});
```

Then update `styles/tailwind.css`:

```css
@theme {
  --font-family-sans: var(--font-sans), system-ui, sans-serif;
}
```

### Adjust Font Sizes

In `styles/tailwind.css`:

```css
@theme {
  /* Headings */
  --font-size-3xl: 2rem; /* h1 */
  --font-size-2xl: 1.5rem; /* h2 */
  --font-size-xl: 1.25rem; /* h3 */
  
  /* Body */
  --font-size-base: 1rem;
  --font-size-sm: 0.875rem;
}
```

---

## Layout & Navigation

### Fixed vs. Sticky Navigation

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  navbarFixed: true, // Fixed at top
  footerFixed: false, // Sticky at bottom
};
```

### Add/Remove Navigation Links

Edit `components/layout/Header.tsx`:

```typescript
const navigation = [
  { name: 'About', href: '/' },
  { name: 'Publications', href: '/publications' },
  { name: 'Projects', href: '/projects' },
  // Add your custom links here
  { name: 'Talks', href: '/talks' },
];
```

### Customize Max Width

In `lib/config/site.ts`:

```typescript
export const siteConfig = {
  maxWidth: '1200px', // Default: '930px'
};
```

---

## Content Types

### Blog Posts

Create a new post in `content/_posts/YYYY-MM-DD-title.md`:

```markdown
---
layout: post
title: Your Post Title
date: 2026-01-18
description: A brief description
tags: [tag1, tag2]
categories: [category1]
featured: true
---

Your content here...
```

### Publications (BibTeX)

Add to `content/_bibliography/papers.bib`:

```bibtex
@article{yourkey2026,
  title={Your Paper Title},
  author={Your Name and Coauthor},
  journal={Conference/Journal},
  year={2026},
  selected={true},
  preview={preview.gif},
  pdf={paper.pdf},
  code={https://github.com/you/repo},
  doi={10.1234/example}
}
```

**Custom Fields**:
- `selected={true}` - Show on homepage
- `preview={filename}` - Preview image/GIF (in `public/assets/img/publication_preview/`)
- `pdf={filename}` - PDF file (in `public/assets/pdf/`)
- `code={url}` - GitHub repository
- `website={url}` - Project website
- `blog={url}` - Blog post about the paper

### Projects

Create `content/_projects/projectname.md`:

```markdown
---
layout: page
title: Project Title
description: Project description
img: /assets/img/project.jpg
importance: 1
category: work
github: username/repo
---

Your project details...
```

### CV/Resume

Edit `content/_data/cv.yml` (structured format):

```yaml
- title: Education
  type: time_table
  contents:
    - title: PhD in Computer Science
      institution: University Name
      year: 2020 - 2024
      description:
        - Research focus area
        - Notable achievements
```

Or provide `public/assets/json/resume.json` (JSON Resume format).

---

## Components

### Homepage Sections

Control which sections appear on the homepage:

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  features: {
    blog: {
      enabled: true,
      showLatestOnHome: true, // Show latest posts
      postsPerPage: 10,
    },
    publications: {
      enabled: true,
      showSelectedOnHome: true, // Show selected papers
    },
    projects: {
      enabled: true,
    },
    news: {
      enabled: true,       showOnHome: true,
    },
  },
};
```

### Social Icons

Add/remove social links in `lib/config/site.ts`:

```typescript
export const siteConfig = {
  socials: {
    email: 'you@example.com',
    github: 'yourusername',
    linkedin: 'yourusername',
    twitter: 'yourusername',
    scholar: 'your-scholar-id',
    orcid: 'your-orcid-id',
    // Add more...
  },
};
```

### Profile Section

Customize bio in `content/pages/about.md` or directly in `components/home/ProfileSection.tsx`.

---

## Advanced

### Add Custom Routes

Create new page in `app/(site)/yourpage/page.tsx`:

```typescript
export default function YourPage() {
  return <div>Your custom page</div>;
}
```

Then add to navigation in `components/layout/Header.tsx`.

### Custom MDX Components

Create `components/mdx/` components and map them in your markdown:

```typescript
// lib/utils/markdown.ts
const components = {
  img: CustomImage,
  a: CustomLink,
  // ...
};
```

### Internationalization (i18n)

The codebase supports multiple languages:

1. Add translations to `lib/config/site.ts`:

```typescript
export const siteConfig = {
  lang: 'en', // or 'es', 'fr', etc.
  // Add translation strings...
};
```

2. Use Next.js i18n routing (see Next.js docs)

### Performance Optimization

#### Enable Image Optimization

In `next.config.mjs`:

```javascript
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200],
},
```

#### Bundle Analysis

```bash
ANALYZE=true pnpm build
```

#### ISR Caching

Edit page files to add revalidation:

```typescript
export const revalidate = 3600; // Revalidate every hour
```

---

## Deployment

### Vercel

```bash
vercel
```

### Netlify

Create `netlify.toml`:

```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### GitHub Pages

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for static export.

---

## Troubleshooting

### Content Not Updating

Clear Next.js cache:

```bash
rm -rf .next
pnpm dev
```

### Styling Not Applying

Rebuild Tailwind:

```bash
pnpm dev # In dev mode, Tailwind auto-rebuilds
```

### Performance Issues

- Enable ISR (`export const revalidate = 3600`)
- Use `next/image` for all images
- Lazy load heavy components with `dynamic()`

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [al-folio Documentation](https://github.com/alshedivat/al-folio/wiki)

---

**Need Help?**  
Open an issue on [GitHub](https://github.com/ayushmorbar/ayxfolio/issues).
