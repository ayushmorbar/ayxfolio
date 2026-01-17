# Project Structure

Overview of the Ayxfolio codebase organization.

## Directory Structure

```
ayxfolio/
├── app/                    # Next.js App Router
│   └── (site)/            # Main site routes
│       ├── page.tsx       # Homepage
│       ├── blog/          # Blog pages
│       ├── publications/  # Publications page
│       ├── projects/      # Projects pages
│       ├── timeline/      # Timeline page
│       ├── talks/         # Talks page
│       ├── awards/        # Awards page
│       ├── contact/       # Contact page
│       ├── cv/            # CV page
│       └── layout.tsx     # Site layout
│
├── components/            # React components
│   ├── blog/             # Blog-specific components
│   ├── cv/               # CV components
│   ├── home/             # Homepage components
│   ├── layout/           # Layout (Header, Footer)
│   ├── projects/         # Project components
│   ├── publications/     # Publication components
│   ├── shared/           # Reusable components
│   ├── ui/               # UI primitives (Card, Button, etc.)
│   └── visualizations/   # Charts, diagrams
│
├── content/              # Content files
│   ├── _bibliography/    # BibTeX publications
│   ├── _data/           # YAML data files
│   ├── _posts/          # Blog posts (Markdown)
│   ├── _projects/       # Project pages
│   └── pages/           # Static pages
│
├── lib/                  # Library code
│   ├── bibtex/          # BibTeX parser
│   ├── config/          # Site configuration
│   ├── constants/       # URL constants
│   ├── content/         # Content loaders
│   ├── theme/           # Theme context
│   └── utils/           # Utility functions
│
├── public/              # Static assets
│   └── assets/          # Images, files
│
├── styles/              # Global styles
│   ├── tailwind.css     # Main stylesheet
│   └── code-blocks.css  # Code styling
│
├── types/               # TypeScript types
│
├── docs/                # Documentation
│   ├── wiki/            # GitHub Wiki source
│   └── *.md             # Original docs
│
└── tests/               # Test files
```

## Key Files

| File | Purpose |
|------|---------|
| `lib/config/site.ts` | Site configuration |
| `app/(site)/layout.tsx` | Main layout wrapper |
| `components/layout/Header.tsx` | Navigation |
| `styles/tailwind.css` | Global styles |
| `.env.example` | Environment template |

## Import Aliases

```typescript
// Components
import { Card } from '@/components/ui';
import { Header } from '@/components/layout';

// Utilities
import { cn, formatDate } from '@/lib/utils';

// Config
import { siteConfig } from '@/lib/config/site';

// Types
import type { Post } from '@/lib/content/blog';
```

## Barrel Exports

Each component directory has an `index.ts` for clean imports:

```typescript
// Instead of
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

// Use
import { Card, Button } from '@/components/ui';
```

## Content Flow

```
content/_posts/*.md
       ↓
lib/content/blog.ts (loads & parses)
       ↓
app/(site)/blog/page.tsx (displays)
```

## Adding New Features

### New Page

1. Create `app/(site)/newpage/page.tsx`
2. Add to navigation in `Header.tsx`

### New Component

1. Create in appropriate directory
2. Export from `index.ts`
3. Use in pages

### New Utility

1. Create in `lib/utils/`
2. Export from `lib/utils/index.ts`
3. Import with `@/lib/utils`
