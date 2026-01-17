# SEO Guide

Ayxfolio includes comprehensive SEO utilities for maximum discoverability.

## Available Utilities

### OpenGraph Tags

```typescript
import { generateOpenGraphTags } from '@/lib/utils/seo';

const og = generateOpenGraphTags({
  title: 'Page Title',
  description: 'Page description',
  image: '/og-image.jpg',
  url: '/page-url',
  type: 'article', // or 'website'
});
```

### Twitter Cards

```typescript
import { generateTwitterCardTags } from '@/lib/utils/seo';

const twitter = generateTwitterCardTags({
  title: 'Page Title',
  description: 'Page description',
  image: '/twitter-image.jpg',
});
```

### JSON-LD Structured Data

```typescript
import { generatePersonJSONLD, generateArticleJSONLD } from '@/lib/utils/seo';

// For author/profile pages
const personSchema = generatePersonJSONLD();

// For blog posts
const articleSchema = generateArticleJSONLD({
  title: 'Post Title',
  description: 'Post description',
  publishedTime: '2024-01-01',
  url: '/blog/post-slug',
});
```

## Using Metadata Generators

For Next.js pages, use the metadata generators:

```typescript
// app/(site)/blog/[slug]/page.tsx
import { generateBlogMetadata } from '@/lib/utils/metadata';

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  
  return generateBlogMetadata({
    title: post.title,
    description: post.description,
    date: post.date,
    image: post.image,
    slug: params.slug,
  });
}
```

## Adding JSON-LD to Pages

```tsx
import { generatePersonJSONLD } from '@/lib/utils/seo';

export default function Page() {
  const jsonLd = generatePersonJSONLD();
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>Your content</main>
    </>
  );
}
```

## Automatic SEO Features

Ayxfolio automatically generates:

- ✅ Sitemap (`/sitemap.xml`)
- ✅ RSS Feed (`/feed.xml`)
- ✅ Robots.txt (`/robots.txt`)
- ✅ Canonical URLs
- ✅ Meta descriptions
- ✅ OpenGraph images

## Best Practices

1. **Unique titles** - Each page should have a unique title
2. **Descriptions** - 150-160 characters for meta descriptions
3. **Images** - 1200x630 for OpenGraph, 1200x600 for Twitter
4. **Canonical URLs** - Prevent duplicate content issues
5. **Structured data** - Helps search engines understand your content

## Testing

Use these tools to verify your SEO:

- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
