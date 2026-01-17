# Comments

Enable discussions on your blog posts with Giscus.

## What is Giscus?

[Giscus](https://giscus.app/) is a comments system powered by GitHub Discussions. It's:

- **Free** - No cost, no ads
- **Open source** - Fully transparent
- **GitHub-based** - Readers comment via GitHub
- **Theme-aware** - Matches your site's theme

## Setup

### 1. Enable GitHub Discussions

1. Go to your repository → Settings → Features
2. Enable **Discussions**
3. Create a category called "Announcements" (or your preference)

### 2. Configure Giscus

1. Go to [giscus.app](https://giscus.app/)
2. Enter your repository name
3. Select category
4. Copy the configuration values

### 3. Add Environment Variables

```env
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=R_kgDOxxxxxx
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=DIC_kwDOxxxxxx
```

### 4. Verify Configuration

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  // ...
  giscus: {
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID,
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
    mapping: 'pathname',
    theme: {
      light: 'light',
      dark: 'dark_dimmed',
    },
  },
};
```

## Enable/Disable Per Post

In post frontmatter:

```yaml
---
title: My Post
comments: true  # Enable comments
---
```

Or disable:

```yaml
---
title: My Post
comments: false  # Disable comments
---
```

## Theming

Giscus automatically follows your site's theme. Customize colors:

```typescript
// lib/config/site.ts
giscus: {
  theme: {
    light: 'light',           // or 'light_high_contrast'
    dark: 'dark_dimmed',      // or 'dark', 'dark_high_contrast'
  },
},
```

## Moderation

Moderate comments directly in GitHub Discussions:

1. Go to your repository
2. Click "Discussions" tab
3. Manage comments, lock threads, etc.

## Troubleshooting

### Comments not loading?

1. Verify environment variables are set
2. Check Discussions is enabled
3. Verify category exists
4. Check browser console for errors

### Wrong theme?

The Giscus component listens for theme changes. If not updating:

```typescript
// Force theme refresh
window.dispatchEvent(new Event('giscus-theme-change'));
```

### Rate limited?

GitHub has API rate limits. Consider:
- Using a GitHub token
- Caching responses
