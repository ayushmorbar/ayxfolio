# Project Structure: Ayxfolio

> **Academic Portfolio Platform** built with Next.js 16, TypeScript, and Tailwind CSS v4

## Architecture Overview

```
ayxfolio/
├── app/                    # Next.js 16 App Router
├── components/             # React components (domain-organized)
├── content/                # Markdown/MDX content & data files
├── lib/                    # Business logic & utilities
├── public/                 # Static assets
├── styles/                 # Global styles (Tailwind CSS v4)
├── tests/                  # Test suites (unit + e2e)
├── scripts/                # Build & automation scripts
└── types/                  # TypeScript type definitions
```

---

## Directory Structure

### 📁 `/app` — Next.js App Router

**Purpose**: Application routes, layouts, and API endpoints.

```
app/
├── (site)/                 # Main site route group
│   ├── layout.tsx          # Root layout (ThemeProvider, Analytics)
│   ├── page.tsx            # Homepage
│   ├── blog/
│   │   ├── page.tsx        # Blog index (paginated)
│   │   └── [slug]/page.tsx # Blog post detail
│   ├── projects/
│   │   ├── page.tsx        # Projects grid
│   │   └── [slug]/page.tsx # Project detail
│   ├── publications/       # Publications list
│   ├── cv/                 # CV/Resume page
│   ├── people/             # People/Profiles
│   ├── repositories/       # GitHub repos
│   ├── teaching/           # Teaching page
│   ├── books/              # Book reviews
│   ├── news/               # News/announcements
│   └── not-found.tsx       # 404 page
├── api/                    # API routes
│   └── github/             # GitHub API proxy
├── feed.xml/               # RSS feed generation
├── robots.txt/             # robots.txt route
└── sitemap.xml/            # Sitemap generation
```

**Key Patterns**:
- Route groups `(site)` for shared layouts
- Dynamic routes `[slug]` for content pages
- Server Components by default
- ISR with `revalidate` for static + fresh data

---

### 📁 `/components` — React Components

**Purpose**: Reusable UI components organized by domain.

```
components/
├── analytics/              # Analytics components
│   └── Tracker.tsx
├── blog/                   # Blog-specific components
│   ├── DistillPost.tsx     # Distill layout for scientific posts
│   ├── Pagination.tsx      # Blog pagination
│   ├── PostCard.tsx        # Blog post card
│   ├── PostHeader.tsx      # Post metadata header
│   └── RelatedPosts.tsx    # Related posts widget
├── books/                  # Book review components
│   └── BookShelf.tsx
├── cv/                     # CV/Resume components
│   ├── CVSection.tsx       # Section renderer (time_table, list, map)
│   └── CVSidebar.tsx       # CV navigation sidebar
├── home/                   # Homepage sections
│   ├── ProfileSection.tsx  # Profile + bio
│   ├── NewsSection.tsx     # Latest announcements
│   ├── LatestPostsSection.tsx
│   └── SelectedPapersSection.tsx
├── layout/                 # Layout components
│   ├── Header.tsx          # Main navigation
│   ├── Footer.tsx          # Site footer
│   ├── NavbarToggle.tsx    # Mobile menu toggle
│   └── ProgressBar.tsx     # Reading progress indicator
├── projects/               # Project portfolio components
│   ├── ProjectCard.tsx     # Project card
│   └── ProjectGrid.tsx     # Responsive grid
├── publications/           # Publications/Bibliography
│   ├── PublicationCard.tsx # Single publication entry
│   ├── PublicationList.tsx # Grouped publication list
│   └── BibSearch.tsx       # Client-side search
├── shared/                 # Shared/utility components
│   ├── BackToTop.tsx       # Scroll-to-top button
│   ├── CopyCode.tsx        # Code block copy button (hydration)
│   ├── Details.tsx         # Collapsible details
│   ├── Giscus.tsx          # GitHub Discussions comments
│   ├── ImageZoom.tsx       # Medium-zoom integration
│   ├── Mermaid.tsx         # Mermaid diagram renderer
│   ├── Newsletter.tsx      # Newsletter subscription
│   ├── NinjaSearch.tsx     # Command palette search
│   ├── RepoCard.tsx        # GitHub repo card
│   ├── SearchButton.tsx    # Search trigger button
│   ├── ThemeToggle.tsx     # Dark mode toggle
│   └── WeChatModal.tsx     # WeChat QR modal
└── visualizations/         # Chart/diagram wrappers
    ├── ChartJS.tsx         # Chart.js wrapper
    ├── ECharts.tsx         # Apache ECharts wrapper
    ├── Plotly.tsx          # Plotly.js wrapper
    ├── Vega.tsx            # Vega/Vega-Lite wrapper
    ├── Leaflet.tsx         # Leaflet maps
    ├── Diff.tsx            # Code diff visualization
    ├── Pseudocode.tsx      # Algorithm pseudocode
    └── Visualizations.tsx  # Auto-detect & hydrate visualizations
```

**Design Principles**:
- **Domain-driven organization**: Group by feature (blog, cv, projects)
- **Shared components**: Reusable utilities in `/shared`
- **Client Components**: Marked with `'use client'` directive
- **Server Components**: Default (no directive)

---

### 📁 `/content` — Content & Data

**Purpose**: Markdown files, YAML data, and BibTeX bibliography.

```
content/
├── _bibliography/          # Academic publications
│   └── papers.bib          # BibTeX file (jekyll-scholar format)
├── _posts/                 # Blog posts (YYYY-MM-DD-title.md)
├── _projects/              # Project portfolio files
├── _news/                  # News/announcements
├── _books/                 # Book reviews
├── _data/                  # YAML data files
│   ├── cv.yml              # CV structured data
│   ├── resume.example.json # JSON Resume format
│   ├── coauthors.yml       # Author metadata
│   ├── venues.yml          # Publication venues (colors, URLs)
│   ├── people.yml          # People/profiles data
│   ├── repositories.yml    # Featured GitHub repos
│   ├── socials.yml         # Social media links
│   └── citations.yml       # Citation data cache
└── pages/                  # Static pages (about, etc.)
    └── about_einstein.md
```

**Content Format**:
- **Markdown frontmatter**: YAML metadata block
- **BibTeX with custom fields**: `preview`, `selected`, `abbr`, `code`, `pdf`, etc.
- **YAML data**: Structured data for dynamic rendering (CV, repos)

---

### 📁 `/lib` — Business Logic

**Purpose**: Core application logic, utilities, and domain services.

```
lib/
├── bibtex/                 # BibTeX parsing & bibliography
│   ├── parser.ts           # BibTeX → TypeScript objects
│   ├── publications.ts     # Publication loaders
│   ├── types.ts            # Publication type definitions
│   └── index.ts
├── config/                 # Application configuration
│   └── site.ts             # Site config (SiteConfig interface)
├── content/                # Content loaders
│   ├── blog.ts             # Blog post loader
│   ├── projects.ts         # Project loader
│   ├── news.ts             # News loader
│   ├── cv.ts               # CV data loader
│   ├── people.ts           # People/profiles loader
│   ├── repositories.ts     # GitHub repos loader
│   ├── books.ts            # Book reviews loader
│   ├── resume.ts           # JSON Resume loader
│   ├── external-posts.ts   # External blog posts (RSS)
│   ├── loader.ts           # Markdown/YAML loader utilities
│   └── index.ts
├── distill/                # Distill.pub interactive articles
│   ├── components/         # Web components (d-article, d-cite, etc.)
│   ├── controller.ts       # State management controller
│   ├── model.ts            # Data model
│   ├── store.ts            # Reactive store
│   ├── transforms.ts       # DOM transformations
│   └── init.ts             # Client initialization
├── seo/                    # SEO & metadata
│   ├── metadata.ts         # Next.js Metadata generation
│   └── index.ts
├── theme/                  # Theme system
│   └── context.tsx         # ThemeProvider (light/dark/system)
└── utils/                  # Utility functions
    ├── cn.ts               # className utilities (clsx)
    ├── date.ts             # Date formatting
    ├── files.ts            # File system utilities
    ├── markdown.ts         # Markdown → HTML (remark/rehype)
    ├── liquid-parser.ts    # Legacy Liquid template parser (migration)
    ├── reading-time.ts     # Reading time estimation
    ├── text.ts             # Text manipulation
    └── index.ts
```

**Architecture Patterns**:
- **Separation of concerns**: Data loading separated from UI
- **Pure functions**: Utilities are stateless and testable
- **Type safety**: All modules fully typed with TypeScript

---

### 📁 `/public` — Static Assets

**Purpose**: Images, documents, and static files.

```
public/
├── assets/
│   ├── img/                # Images
│   │   ├── publication_preview/  # Publication thumbnails
│   │   └── prof_pic.jpg   # Profile image
│   ├── pdf/                # PDF files (papers, CV)
│   ├── json/               # Static JSON data
│   │   ├── resume.json     # JSON Resume
│   │   └── table_data.json
│   ├── html/               # Static HTML files
│   └── plotly/             # Plotly visualizations
├── favicon.ico             # Site favicon
└── robots.txt              # Crawl instructions (generated)
```

**Asset Strategy**:
- **Next/Image optimization**: Use `next/image` for automatic format conversion
- **Static paths**: Accessible via `/assets/...` URLs
- **CDN-friendly**: All assets are cache-friendly

---

### 📁 `/styles` — Global Styles

**Purpose**: Tailwind CSS v4 configuration and global styles.

```
styles/
└── tailwind.css            # Tailwind entry point
    ├── @source directives  # Scan directories
    ├── @theme              # Custom design tokens
    └── @layer utilities    # Custom utilities
```

**Styling Strategy**:
- **Tailwind CSS v4**: CSS-first configuration
- **Custom tokens**: Colors, fonts, spacing
- **Dark mode**: Via `data-theme` attribute
- **No SCSS**: Fully migrated from legacy SCSS

---

### 📁 `/tests` — Test Suites

**Purpose**: Unit and E2E tests.

```
tests/
├── unit/                   # Vitest unit tests
│   └── components/
│       └── Header.test.tsx
├── e2e/                    # Playwright E2E tests
│   └── home.spec.ts
└── setup.tsx               # Test environment setup
```

**Testing Stack**:
- **Unit**: Vitest + React Testing Library
- **E2E**: Playwright
- **Coverage**: v8 coverage provider

---

### 📁 `/scripts` — Automation

**Purpose**: Build scripts and utilities.

```
scripts/
└── update-citations.ts     # Fetch citation counts (Google Scholar, etc.)
```

---

### 📁 `/types` — TypeScript Definitions

**Purpose**: Global type definitions and module augmentations.

```
types/
├── citation-js.d.ts        # citation-js type definitions
├── visualizations.d.ts     # Visualization library types
└── types.d.ts              # Global type declarations
```

---

## Configuration Files

| File | Purpose |
|------|---------|
| `next.config.mjs` | Next.js configuration |
| `tsconfig.json` | TypeScript compiler options |
| `eslint.config.mjs` | ESLint rules (Next.js + a11y) |
| `.prettierrc` | Code formatting rules |
| `tailwind.config.ts` | Tailwind CSS configuration (legacy, unused) |
| `postcss.config.mjs` | PostCSS + Tailwind v4 plugin |
| `vitest.config.ts` | Vitest test runner config |
| `playwright.config.ts` | Playwright E2E config |
| `lighthouserc.json` | Lighthouse CI config |
| `vercel.json` | Vercel deployment config |
| `package.json` | Dependencies & scripts |
| `pnpm-lock.yaml` | Lockfile (pnpm) |

---

## Key Architectural Decisions

### 1. **Server-First Rendering**
- All pages are Server Components by default
- Client Components only when required (`'use client'`)
- ISR (Incremental Static Regeneration) for content freshness

### 2. **Content Hydration Strategy**
- Blog posts use `dangerouslySetInnerHTML` with client-side hydration components (`CopyCode`, `Visualizations`)
- Avoids complex MDX AST transformations while preserving al-folio HTML structure

### 3. **Domain-Driven Component Organization**
- Components grouped by feature (blog, cv, projects)
- Shared utilities in `/shared`
- Visualization wrappers in `/visualizations`

### 4. **Type Safety**
- Strict TypeScript mode enabled
- `noUncheckedIndexedAccess` for array safety
- Fully typed content loaders and utilities

### 5. **Performance Optimizations**
- Dynamic imports for heavy libraries (Chart.js, Leaflet, Plotly)
- `next/image` for automatic image optimization
- Code splitting via route-based chunks

---

## Migration Path from al-folio

| al-folio (Jekyll) | ayxfolio (Next.js) |
|-------------------|---------------------|
| `_layouts/` | `app/(site)/layout.tsx` |
| `_includes/` | `components/` |
| `_posts/` | `content/_posts/` |
| `_projects/` | `content/_projects/` |
| `_bibliography/papers.bib` | `content/_bibliography/papers.bib` |
| `_data/*.yml` | `content/_data/*.yml` |
| `_sass/` | `styles/tailwind.css` (Tailwind v4) |
| `assets/js/*.js` | `components/shared/*.tsx` (React) |
| `_plugins/*.rb` | `lib/` (TypeScript utilities) |

---

## Development Workflow

```bash
# Install dependencies
pnpm install

# Development server (Turbopack)
pnpm dev

# Type checking
pnpm typecheck

# Linting
pnpm lint

# Formatting
pnpm format

# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Production build
pnpm build

# Start production server
pnpm start
```

---

## Deployment

- **Platform**: Vercel (recommended)
- **Analytics**: `@vercel/analytics` integrated
- **Build command**: `pnpm build`
- **Output directory**: `.next/`
- **Node version**: `>=20.9.0`

---

## Maintenance Guidelines

### Adding a New Page
1. Create route file in `app/(site)/[page-name]/page.tsx`
2. Update navigation in `components/layout/Header.tsx`
3. Add metadata generation

### Adding a New Component
1. Place in appropriate domain folder (`components/[domain]/`)
2. Use TypeScript interfaces for props
3. Mark as `'use client'` only if needed
4. Add unit tests in `tests/unit/components/`

### Adding New Content
1. Create Markdown file in `content/_[collection]/`
2. Use YAML frontmatter for metadata
3. Follow naming convention: `YYYY-MM-DD-title.md` (for posts)

---

## License

Apache 2.0 (see `LICENSE` file)

---

**Last Updated**: 2026-01-18  
**Maintainer**: Ayush Morbar  
**Version**: 0.1.0
