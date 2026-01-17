# Migration Guide: al-folio to Ayxfolio

Step-by-step guide to migrate your existing al-folio site to Ayxfolio.

---

## Overview

Ayxfolio is designed to be compatible with al-folio's content structure. Most
content files can be copied directly.

**Migration Time:** ~30 minutes for basic migration

---

## Before You Start

1. **Backup your al-folio site**
2. Note any custom modifications you've made
3. Have your al-folio repository accessible

---

## Step 1: Clone Ayxfolio

```bash
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
```

---

## Step 2: Migrate Content

### Blog Posts

Copy your posts:

```bash
cp -r YOUR_AL_FOLIO/_posts/* ayx-folio/next-app/content/_posts/
```

**Format is identical:** `YYYY-MM-DD-title.md`

Frontmatter is compatible:

```yaml
---
title: Post Title
date: 2024-01-15
categories: [research]
tags: [ml, paper]
---
```

### Publications

Copy your bibliography:

```bash
cp YOUR_AL_FOLIO/_bibliography/papers.bib ayx-folio/next-app/content/_bibliography/
```

BibTeX format is **fully compatible**, including custom fields:

- `pdf`, `code`, `slides`, `video`, `html`
- `selected`, `preview`, `abbr`
- `altmetric`, `dimensions`

### Projects

Copy project files:

```bash
cp -r YOUR_AL_FOLIO/_projects/* ayx-folio/next-app/content/_projects/
```

### News

Copy news items:

```bash
cp -r YOUR_AL_FOLIO/_news/* ayx-folio/next-app/content/_news/
```

### CV

Copy CV data:

```bash
cp YOUR_AL_FOLIO/_data/cv.yml ayx-folio/next-app/content/_data/
```

### Repositories

Copy repository config:

```bash
cp YOUR_AL_FOLIO/_data/repositories.yml ayx-folio/next-app/content/_data/
```

---

## Step 3: Migrate Assets

### Images

```bash
cp -r YOUR_AL_FOLIO/assets/img/* ayx-folio/next-app/public/img/
```

### PDFs

```bash
cp -r YOUR_AL_FOLIO/assets/pdf/* ayx-folio/next-app/public/pdf/
```

### Profile Picture

```bash
cp YOUR_AL_FOLIO/assets/img/prof_pic.jpg ayx-folio/next-app/public/img/
```

---

## Step 4: Update Configuration

### Basic Settings

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  // From _config.yml
  firstName: 'Your',
  lastName: 'Name',
  description: 'Your description',
  url: 'https://your-site.com',

  // Social links from _data/socials.yml
  socials: {
    email: 'you@example.com',
    github: 'yourusername',
    linkedin: 'yourusername',
    twitter: 'yourusername',
    scholar: 'YOUR_SCHOLAR_ID',
  },
};
```

### Mapping from \_config.yml

| al-folio `_config.yml` | Ayxfolio `site.ts`   |
| ---------------------- | -------------------- |
| `first_name`           | `firstName`          |
| `last_name`            | `lastName`           |
| `description`          | `description`        |
| `url`                  | `url`                |
| `baseurl`              | Not needed           |
| `title`                | Generated from names |

---

## Step 5: Verify Migration

Start the development server:

```bash
pnpm dev
```

Check each page:

1. ✅ Homepage - Profile, news, publications
2. ✅ Blog - All posts load
3. ✅ Publications - BibTeX entries display
4. ✅ CV - Sections render correctly
5. ✅ Projects - Cards show properly

---

## Feature Mapping

| al-folio Feature         | Ayxfolio Equivalent              |
| ------------------------ | -------------------------------- |
| Profile section          | Homepage profile                 |
| News                     | `content/_news/`                 |
| Blog                     | `content/_posts/`                |
| Publications             | `content/_bibliography/`         |
| Projects                 | `content/_projects/`             |
| CV                       | `content/_data/cv.yml`           |
| Repositories             | `content/_data/repositories.yml` |
| Dark mode                | Theme toggle                     |
| Search                   | Ctrl+K command palette           |
| Comments (Disqus/Giscus) | Giscus support                   |

---

## Common Issues

### Images Not Loading

Update image paths from Jekyll to Next.js format:

```markdown
<!-- al-folio -->

![Image]({{ '/assets/img/photo.jpg' | relative_url }})

<!-- Ayxfolio -->

![Image](/img/photo.jpg)
```

### Liquid Templates Not Working

Liquid syntax needs to be converted to React. For simple cases:

```liquid
<!-- al-folio -->
{% if page.featured %}Featured{% endif %}

<!-- Ayxfolio (in component) -->
{featured && <span>Featured</span>}
```

### Math Not Rendering

Ayxfolio uses KaTeX. Ensure math delimiters are correct:

```markdown
Inline: $E = mc^2$ Block: $$E = mc^2$$
```

---

## Getting Help

- [Ayxfolio Issues](https://github.com/ayushmorbar/ayx-folio/issues)
- [Ayxfolio Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)

---

## What's Different?

### Improvements in Ayxfolio

- ⚡ Faster build times (seconds vs minutes)
- 🔥 Hot module replacement (instant updates)
- 📦 Modern bundling (optimized assets)
- 🔍 Better search (command palette)
- 🎨 Improved theme switching
- 📱 Better mobile experience

### What's Not Migrated

- Jekyll plugins (need React equivalents)
- Custom Liquid templates (need React components)
- Ruby scripts (need Node.js equivalents)

---

## Need More Help?

If you encounter issues during migration, please open a
[GitHub Issue](https://github.com/ayushmorbar/ayx-folio/issues) with:

1. Your al-folio version
2. Error messages
3. Steps to reproduce
