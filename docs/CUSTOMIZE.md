# Customization Guide

Complete guide to customizing your Ayxfolio portfolio.

---

## Table of Contents

- [Configuration](#configuration)
- [Personal Information](#personal-information)
- [Social Links](#social-links)
- [Theme & Colors](#theme--colors)
- [Adding Content](#adding-content)
  - [Blog Posts](#blog-posts)
  - [Publications](#publications)
  - [Projects](#projects)
  - [News](#news)
  - [CV](#cv)
- [Navigation](#navigation)
- [Features](#features)
- [Deployment](#deployment)

---

## Configuration

All site configuration is centralized in `lib/config/site.ts`. This is the
**single source of truth** for your site settings.

### Basic Site Settings

```typescript
export const siteConfig = {
  // Site metadata
  title: 'Your Name',
  firstName: 'Your',
  lastName: 'Name',
  description: 'Researcher at University',

  // URLs
  url: 'https://yoursite.com',

  // Locale
  lang: 'en-US',

  // Keywords for SEO
  keywords: ['research', 'academic', 'portfolio'],
};
```

---

## Personal Information

### Profile Section

Edit your profile in the homepage component (`app/(site)/page.tsx`):

```tsx
// Profile image
<img src="/img/prof_pic.jpg" alt="Your Name" />

// Title
<h1>Your Name</h1>

// Position
<p>Researcher @ University</p>
```

### Profile Picture

Place your profile picture in:

```
public/img/prof_pic.jpg
```

---

## Social Links

Configure social links in `lib/config/site.ts`:

```typescript
socials: {
  email: 'you@example.com',
  github: 'yourusername',
  linkedin: 'yourusername',
  twitter: 'yourusername',
  scholar: 'YOUR_GOOGLE_SCHOLAR_ID',
  orcid: '0000-0000-0000-0000',
  rss: true, // Enable RSS feed
}
```

### Supported Platforms

| Platform       | Config Key     | URL Format                   |
| -------------- | -------------- | ---------------------------- |
| Email          | `email`        | `mailto:` link               |
| GitHub         | `github`       | `github.com/{username}`      |
| LinkedIn       | `linkedin`     | `linkedin.com/in/{username}` |
| Twitter/X      | `twitter`      | `twitter.com/{username}`     |
| Google Scholar | `scholar`      | Scholar user ID              |
| ORCID          | `orcid`        | Full ORCID ID                |
| ResearchGate   | `researchgate` | Profile name                 |

---

## Theme & Colors

### Theme Toggle

The site supports light, dark, and system themes. Users can toggle via the
navbar button.

### Custom Colors

Edit `styles/_themes.scss`:

```scss
:root {
  // Primary theme color
  --global-theme-color: #6c5ce7;

  // Hover state
  --global-hover-color: #5b4cdb;

  // Divider color
  --global-divider-color: #e8e8e8;
}

[data-theme='dark'] {
  --global-theme-color: #bb86fc;
  --global-hover-color: #a06cd5;
  --global-divider-color: #424242;
}
```

### Available Color Presets

| Color  | Light Mode | Dark Mode |
| ------ | ---------- | --------- |
| Purple | `#6c5ce7`  | `#bb86fc` |
| Blue   | `#0984e3`  | `#64b5f6` |
| Green  | `#00b894`  | `#81c784` |
| Red    | `#d63031`  | `#ef5350` |
| Orange | `#e17055`  | `#ff8a65` |

---

## Adding Content

### Blog Posts

Create blog posts in `content/_posts/`:

```
content/_posts/
└── 2024-01-15-my-first-post.md
```

**Frontmatter:**

```yaml
---
title: My First Blog Post
date: 2024-01-15
description: A short description for SEO
categories: [research]
tags: [machine-learning, paper]
featured: true
giscus_comments: true
toc:
  sidebar: left
---
Your content here...
```

### Publications

Add publications to `content/_bibliography/papers.bib`:

```bibtex
@article{yourname2024,
  title = {Your Paper Title},
  author = {Your Name and Coauthor Name},
  journal = {Journal Name},
  year = {2024},
  doi = {10.xxxx/xxxxx},

  // Custom fields for buttons
  pdf = {your-paper.pdf},
  code = {https://github.com/you/repo},
  selected = {true},  // Shows on homepage
  preview = {paper-preview.png},
}
```

**Supported BibTeX Fields for Badges:**

| Field      | Button | Description         |
| ---------- | ------ | ------------------- |
| `abstract` | ABS    | Expandable abstract |
| `pdf`      | PDF    | Link to PDF file    |
| `code`     | Code   | GitHub repository   |
| `html`     | HTML   | Web version         |
| `slides`   | Slides | Presentation slides |
| `video`    | Video  | Video link          |
| `doi`      | DOI    | Adds DOI link       |
| `arxiv`    | arXiv  | arXiv ID            |
| `selected` | -      | Shows on homepage   |

### Projects

Create projects in `content/_projects/`:

```yaml
---
title: Project Name
description: Short description
img: /img/project-thumb.jpg
importance: 1
category: research
---
Detailed project description...
```

### News

Add news items in `content/_news/`:

```yaml
---
date: 2024-01-15
inline: true
---
🎉 Excited to announce our paper was accepted at NeurIPS 2024!
```

### CV

Edit your CV in `content/_data/cv.yml`:

```yaml
- title: General Information
  type: map
  contents:
    - name: Full Name
      value: Albert Einstein
    - name: Languages
      value: English, German

- title: Education
  type: time_table
  contents:
    - title: PhD
      institution: ETH Zurich
      year: 1905
      description:
        - Dissertation on molecular dimensions
```

---

## Navigation

### Menu Items

Edit navigation in `lib/config/site.ts`:

```typescript
navigation: [
  { name: 'about', path: '/' },
  { name: 'blog', path: '/blog' },
  { name: 'publications', path: '/publications' },
  { name: 'projects', path: '/projects' },
  { name: 'cv', path: '/cv' },
  { name: 'repositories', path: '/repositories' },
];
```

### Dropdown Menus

Create submenus with nested navigation:

```typescript
{
  name: 'submenus',
  dropdown: true,
  items: [
    { name: 'Teaching', path: '/teaching' },
    { name: 'Books', path: '/books' },
  ]
}
```

---

## Features

### Enabling/Disabling Features

```typescript
features: {
  darkMode: true,        // Theme toggle
  search: true,          // Ctrl+K search
  backToTop: true,       // Back to top button
  progressBar: true,     // Reading progress
  comments: 'giscus',    // 'giscus', 'disqus', or false
}
```

### Comments (Giscus)

1. Go to [giscus.app](https://giscus.app)
2. Configure with your repository
3. Add environment variables:

```env
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=R_xxxxx
NEXT_PUBLIC_GISCUS_CATEGORY_ID=DIC_xxxxx
```

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

### GitHub Pages

```bash
# Build static export
pnpm build
pnpm export

# Deploy the `out` folder to GitHub Pages
```

### Self-Hosted

```bash
# Build production
pnpm build

# Start server
pnpm start

# Or use PM2
pm2 start npm --name "ayxfolio" -- start
```

---

## Need Help?

- [GitHub Issues](https://github.com/ayushmorbar/ayx-folio/issues)
- [Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
- [FAQ](FAQ.md)
