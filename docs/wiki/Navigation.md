# Navigation

Customize header navigation and page structure.

## Header Navigation

Edit `components/layout/Header.tsx`:

```typescript
const navItems: NavItem[] = [
  // Primary navigation (always visible)
  { title: 'about', href: '/', nav: true },
  { title: 'blog', href: '/blog', nav: true },
  { title: 'publications', href: '/publications', nav: true },
  { title: 'projects', href: '/projects', nav: true },
  { title: 'timeline', href: '/timeline', nav: true },
  
  // Dropdown menu
  {
    title: 'more',
    nav: true,
    children: [
      { title: 'cv', href: '/cv' },
      { title: 'talks', href: '/talks' },
      { title: 'awards', href: '/awards' },
      { title: 'teaching', href: '/teaching' },
      { title: 'news', href: '/news' },
      { title: 'people', href: '/people' },
      { title: 'books', href: '/books' },
      { title: 'repositories', href: '/repositories' },
      { title: 'contact', href: '/contact' },
    ],
  },
];
```

## Adding a New Page

### 1. Create the Page

```typescript
// app/(site)/newpage/page.tsx
import { siteConfig } from '@/lib/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `New Page | ${siteConfig.title}`,
  description: 'Description of the new page',
};

export default function NewPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-4">New Page</h1>
      <p>Your content here</p>
    </div>
  );
}
```

### 2. Add to Navigation

```typescript
// In Header.tsx navItems array
{ title: 'newpage', href: '/newpage', nav: true },
```

## Hiding Pages

To keep a page but hide from navigation:

1. Remove from `navItems` array
2. Page still accessible via direct URL

## External Links

Add external links to navigation:

```typescript
{
  title: 'github',
  href: 'https://github.com/username',
  nav: true,
  external: true, // Opens in new tab
}
```

## Mobile Navigation

The mobile menu automatically adapts to your `navItems` configuration. Dropdowns become expandable sections.

## Footer Navigation

Edit `components/layout/Footer.tsx` to customize footer links.

## Best Practices

1. **Keep primary nav short** - 5-6 items max
2. **Group related items** - Use dropdown for overflow
3. **Use clear labels** - Brief, descriptive titles
4. **Consider mobile** - Test on small screens
5. **Maintain consistency** - Match nav with content
