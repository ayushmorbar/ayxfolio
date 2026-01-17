# Ayxfolio - Modern Academic Portfolio Template

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ayushmorbar/ayxfolio)

A production-ready, enterprise-grade academic portfolio template built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

---

## ✨ Features

### Core
- 🚀 **Next.js 16** with App Router, React Server Components & ISR
- 💎 **TypeScript** strict mode for type safety
- 🎨 **Tailwind CSS v4** (CSS-first configuration)
- 📱 **Fully Responsive** design
- 🌗 **Dark Mode** with system preference support
- ⚡ **Optimized Performance** (Lighthouse score > 95)

### Content
- 📝 **Blog** with markdown/MDX support
- 📚 **Publications** from BibTeX files
- 🎯 **Projects** with rich media
- 👤 **CV/Resume** rendering
- 📰 **News** section
- 📖 **Books** showcase

### Advanced Features
- 🔍 **SEO Optimized** (OpenGraph, Twitter Cards, JSON-LD)
- ♿ **Accessible** (WCAG compliant, skip links, ARIA)
- 💬 **Comments** via Giscus
- 📊 **Analytics** (Vercel Analytics, Google Analytics)
- 🔎 **Search** with Ninja Keys
- 📈 **Reading Progress** bar
- 🖼️ **Image Zoom** on click
- 📋 **Copy Code** buttons

### Developer Experience
- ✅ **Type-safe** environment variables
- 🎯 **Barrel Exports** for clean imports
- 🧩 **Modular Components** library
- 🛠️ **Utility Functions** (SEO, content, errors)
- 📚 **Comprehensive Documentation**
- ✨ **Zod Validation** for config

---

## 📦 What's Included

### UI Components (10+)
```tsx
import {
  Badge,           // Status badges & tags
  Button,          // Action buttons
  Card,            // Content containers
  Skeleton,        // Loading placeholders
  LoadingSpinner,  // Loading indicators
  Modal,           // Dialogs & modals
} from '@/components/ui';
```

### Utilities
- **SEO**: OpenGraph, Twitter Cards, JSON-LD, Metadata generators
- **Content**: Reading time, excerpts, table of contents
- **Social**: Link generators for 15+ platforms
- **Errors**: Centralized error handling & logging

### Documentation
- `SETUP.md` — Quick start guide
- `CUSTOMIZATION.md` — Advanced customization
- `PROJECT_STRUCTURE.md` — Architecture overview
- `.env.example` — Configuration template

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/ayushmorbar/ayxfolio.git
cd ayxfolio
pnpm install
```

### 2. Configure

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 3. Customize

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  title: 'Your Name',
  firstName: 'Your',
  lastName: 'Name',
  description: 'Your description',
  url: 'https://your-domain.com',
  socials: {
    email: 'your.email@domain.com',
    github: 'yourusername',
    // ...
  },
};
```

### 4. Run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📝 Content Structure

```
content/
├── _bibliography/     # BibTeX publications
│   └── papers.bib
├── _posts/           # Blog posts (markdown)
├── _projects/        # Projects (markdown)
├── _data/           # Structured data
│   ├── cv.yml
│   └── news.yml
└── pages/           # Static pages
```

---

## 🎨 Customization

### Colors

Edit `styles/tailwind.css`:

```css
@theme {
  --color-orange-color: #your-brand-color;
}
```

### Adding Pages

Create a new page in `app/(site)/yourpage/page.tsx`:

```tsx
export default function YourPage() {
  return <div>Your content</div>;
}
```

### Using Components

```tsx
import { Card, CardHeader, CardContent, Badge } from '@/components/ui';

<Card variant="elevated">
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardContent>
    <Badge variant="primary">Featured</Badge>
    <p>Content</p>
  </CardContent>
</Card>
```

---

## 🔧 Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript checks
```

---

## 📊 SEO & Analytics

### OpenGraph & Twitter Cards

Automatically generated for all pages with proper metadata.

### JSON-LD Structured Data

```tsx
import { generatePersonJSONLD } from '@/lib/utils/seo';

const jsonLd = generatePersonJSONLD();
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
```

### Analytics

Set `NEXT_PUBLIC_GA_ID` for Google Analytics or enable Vercel Analytics in deployment.

---

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ayushmorbar/ayxfolio)

1. Click "Deploy"
2. Add environment variables
3. Deploy!

### Other Platforms

- **Netlify**: Supports Next.js out of the box
- **Cloudflare Pages**: Use `@cloudflare/next-on-pages`
- **Self-hosted**: Use `pnpm build && pnpm start`

---

## 📚 Documentation

- [SETUP.md](./SETUP.md) — Detailed setup guide
- [CUSTOMIZATION.md](./CUSTOMIZATION.md) — Full customization reference
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) — Architecture documentation

---

## 🤝 Contributing

Contributions are welcome! Please read the contribution guidelines first.

---

## 📄 License

MIT License - feel free to use this template for your portfolio.

---

## 🙏 Acknowledgments

- Inspired by [al-folio](https://github.com/alshedivat/al-folio)
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Tabler Icons](https://tabler-icons.io) & [Academicons](https://jpswalsh.github.io/academicons/)

---

## 💬 Support

- 📚 [Documentation](./docs/)
- 🐛 [Issues](https://github.com/ayushmorbar/ayxfolio/issues)
- 💬 [Discussions](https://github.com/ayushmorbar/ayxfolio/discussions)

---

**Built with excellence** 🚀
