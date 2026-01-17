# Frequently Asked Questions

Comprehensive answers to common questions about Ayxfolio. If you don't find your
answer here, please check
[GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions) or
[open an issue](https://github.com/ayushmorbar/ayx-folio/issues).

<!--ts-->

- [Frequently Asked Questions](#frequently-asked-questions)
  - [General Questions](#general-questions)
  - [Installation & Setup](#installation--setup)
  - [Content Management](#content-management)
  - [Customization](#customization)
  - [Deployment](#deployment)
  - [Troubleshooting](#troubleshooting)
  - [Migration from al-folio](#migration-from-al-folio)
  - [Performance & SEO](#performance--seo)
  - [Features](#features)

<!--te-->

---

## General Questions

### What is Ayxfolio?

Ayxfolio is a modern academic portfolio template built with Next.js 16 and
React 19. It's a complete port of the beloved
[al-folio](https://github.com/alshedivat/al-folio) Jekyll theme, reimagined for
the modern web with improved performance, developer experience, and deployment
flexibility.

### Why should I use Ayxfolio instead of al-folio?

**Choose Ayxfolio if you want:**

- ⚡ Faster build times and hot module replacement
- 🎯 Type-safe development with TypeScript
- 🔧 Modern React component architecture
- 🚀 Flexible deployment (Vercel, Netlify, Docker, self-hosted)
- 🛠️ Better developer experience with modern tooling

**Stick with al-folio if you:**

- ✅ Prefer Jekyll and Ruby ecosystem
- ✅ Need GitHub Pages native integration
- ✅ Don't want to learn React/Next.js

### Do I need to know React or TypeScript?

**No!** For basic usage, you only need to:

- Edit configuration files (`lib/config/site.ts`)
- Write content in Markdown
- Update BibTeX files for publications
- Modify SCSS for styling

React/TypeScript knowledge is only needed if you want to create custom
components or deeply customize functionality.

### Is Ayxfolio free?

Yes! Ayxfolio is open-source and licensed under the Apache License 2.0. You can:

- ✅ Use it for personal or commercial projects
- ✅ Modify it to suit your needs
- ✅ Distribute your modified version
- ✅ Use it without attribution (though appreciated!)

### How is this different from the original al-folio?

| Aspect               | al-folio (Jekyll)      | Ayxfolio (Next.js)              |
| -------------------- | ---------------------- | ------------------------------- |
| **Framework**        | Jekyll 4.x             | Next.js 16.x                    |
| **Language**         | Ruby + Liquid          | TypeScript + React              |
| **Build Speed**      | ~30-60s                | ~5-10s (Turbopack)              |
| **Hot Reload**       | Full rebuild           | Instant HMR                     |
| **Type Safety**      | None                   | Full TypeScript                 |
| **Deployment**       | GitHub Pages primarily | Anywhere (Vercel, Docker, etc.) |
| **Component Reuse**  | Includes/Partials      | React Components                |
| **State Management** | Page-level             | React Hooks/Context             |
| **Testing**          | Limited                | Vitest + Playwright             |

---

## Installation & Setup

### What are the system requirements?

**Minimum Requirements:**

- Node.js 20.9.0 or higher
- pnpm 8.0 or higher (or npm 9.0+)
- 512MB RAM
- 1GB free disk space

**Recommended:**

- Node.js 20.x LTS
- pnpm 10.x
- 2GB RAM
- 5GB free disk space (for node_modules and build artifacts)

### Which package manager should I use?

We recommend **pnpm** for several reasons:

- 📦 Faster installation (3x faster than npm)
- 💾 Saves disk space (symlinks shared dependencies)
- 🔒 Stricter dependency resolution
- ✅ Better monorepo support

However, npm and yarn also work fine:

```bash
# Using npm
npm install
npm run dev

# Using yarn
yarn install
yarn dev
```

### I get "Module not found" errors after installation

**Solution 1**: Clear cache and reinstall

```bash
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
```

**Solution 2**: Check Node.js version

```bash
node --version  # Should be 20.9.0+
```

**Solution 3**: Try with legacy peer deps

```bash
npm install --legacy-peer-deps
```

### Port 3000 is already in use

**Solution 1**: Use a different port

```bash
pnpm dev -- -p 3001
```

**Solution 2**: Kill the process using port 3000

```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### How do I update to the latest version?

```bash
# If you forked the repository
git remote add upstream https://github.com/ayushmorbar/ayxfolio.git
git fetch upstream
git merge upstream/main

# Update dependencies
pnpm install

# Rebuild
pnpm build
```

### Can I use npm or yarn instead of pnpm?

Yes! While we recommend pnpm, both npm and yarn work fine:

```bash
# Using npm
npm install
npm run dev

# Using yarn
yarn install
yarn dev
```

Just delete `pnpm-lock.yaml` first if switching package managers.

### The installation is taking too long

**Causes & Solutions:**

- **Slow internet**: Use a faster connection or try again later
- **Firewall/Proxy**: Configure npm/pnpm registry:
  ```bash
  pnpm config set registry https://registry.npmjs.org/
  ```
- **Antivirus**: Temporarily disable during installation
- **Use pnpm**: It's generally faster than npm

### Docker installation fails

**Common issues:**

- Docker daemon not running: `docker info` to check
- Insufficient permissions: Run with appropriate permissions
- Clear Docker cache: `docker system prune -a`
- Check Dockerfile syntax: Ensure no errors in Dockerfile

---

## Content Management

### How do I add a blog post?

Create a file in `content/_posts/` with the format `YYYY-MM-DD-title.md`:

```markdown
---
title: My First Blog Post
date: 2024-01-15
description: A brief description for SEO
categories: [research, tutorial]
tags: [machine-learning, python, pytorch]
author: Your Name
featured: true
giscus_comments: true
toc:
  sidebar: left
---

Your post content here with **Markdown** formatting!

## Section 1

Content...

### Code Example

\`\`\`python def hello_world(): print("Hello from Ayxfolio!") \`\`\`
```

### How do I add a publication?

Add a BibTeX entry to `content/_bibliography/papers.bib`:

```bibtex
@article{yourname2024,
  title = {Your Amazing Paper Title},
  author = {Your Name and John Doe and Jane Smith},
  journal = {Nature Machine Intelligence},
  year = {2024},
  volume = {6},
  pages = {123--456},
  doi = {10.1038/s42256-024-00001-2},

  % Optional fields for enhanced display
  pdf = {yourname2024.pdf},           % Put PDF in public/pdf/
  code = {https://github.com/you/project},
  slides = {yourname2024_slides.pdf},
  poster = {yourname2024_poster.pdf},
  video = {https://youtube.com/watch?v=xxxxx},
  website = {https://project-website.com},
  abstract = {This paper presents...},
  preview = {yourname2024_preview.png},  % Put in public/img/publication_preview/
  selected = {true},                     % Show on homepage
  abbr = {NMI},                         % Journal abbreviation badge
  bibtex_show = {true},                 % Show BibTeX button
  altmetric = {12345678},               % Altmetric ID
  dimensions = {true}                    % Show Dimensions badge
}
```

### How do I show publications on the homepage?

Add `selected = {true}` to the BibTeX entry. Only publications marked as
selected will appear on the homepage.

### How do I add projects?

Create a markdown file in `content/_projects/`:

```markdown
---
title: My Research Project
description: A brief one-line description
img: /img/projects/project-thumbnail.jpg
importance: 1 # Lower numbers appear first
category: research # Group projects by category
github: username/repo # Optional: GitHub repo
redirect: https://... # Optional: External link
---

Full project description with images, code, videos, etc.

![Project Demo](/img/projects/demo.gif)

## Features

- Feature 1
- Feature 2
```

### How do I add my CV?

Edit `content/_data/cv.yml`:

```yaml
# Education section with timeline
- title: Education
  type: time_table
  contents:
    - title: PhD in Computer Science
      institution: Stanford University
      year: 2020 - 2024
      description:
        - Thesis: 'Deep Learning for...'
        - Advisor: Prof. John Doe
        - GPA: 4.0/4.0

# Skills as simple list
- title: Skills
  type: list
  contents:
    - Python, TypeScript, C++, CUDA
    - PyTorch, TensorFlow, JAX
    - React, Next.js, Node.js

# Awards with nested structure
- title: Awards
  type: nested_list
  contents:
    - title: Best Paper Award
      items:
        - Conference on Machine Learning (2023)
        - $5,000 prize
```

### How do I add news announcements?

Create files in `content/_news/`:

**Short announcement (inline):**

```markdown
---
date: 2024-01-15
inline: true
---

Brief announcement text that appears in the news table.
```

**Long announcement (separate page):**

```markdown
---
date: 2024-01-15
inline: false
title: Major Achievement Unlocked
---

Full announcement with detailed information...
```

### Can I use Jupyter notebooks in blog posts?

Currently, native Jupyter notebook rendering is planned but not yet implemented.
As a workaround:

1. Convert notebook to Markdown:
   `jupyter nbconvert notebook.ipynb --to markdown`
2. Place the output in `content/_posts/`
3. Copy images to `public/img/`

### How do I organize posts by categories and tags?

Categories and tags are automatically generated from your post frontmatter:

```yaml
---
categories: [research, tutorial] # Main categories
tags: [ml, nlp, pytorch] # Specific tags
---
```

Access them at:

- `/blog/category/research`
- `/blog/tag/ml`

### Can I schedule posts for future publication?

Not automatically, but you can:

1. Set a future date in the frontmatter
2. Keep the file in `content/_posts/`
3. The post will show the future date but be visible immediately

For true scheduling, use CI/CD to merge at a specific time.

---

## Customization

### How do I change the theme color?

Edit `styles/_themes.scss`:

```scss
:root {
  --global-theme-color: #6c5ce7; // Your primary color
  --global-hover-color: #5b4cdb; // Hover state
  --global-text-color: #000000; // Text color
}

[data-theme='dark'] {
  --global-theme-color: #bb86fc; // Dark mode primary
  --global-hover-color: #9e6de6; // Dark mode hover
  --global-text-color: #ffffff; // Dark mode text
}
```

Popular color schemes:

- **Purple**: `#6c5ce7` / `#bb86fc`
- **Blue**: `#0984e3` / `#64b5f6`
- **Green**: `#00b894` / `#81c784`
- **Red**: `#d63031` / `#ef5350`

### How do I change fonts?

Edit `styles/_base.scss`:

```scss
body {
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
}

// For headings
h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: 'Poppins', sans-serif;
}

// For code
code,
pre {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
}
```

To use custom fonts, add them to `public/fonts/` and import in `app/layout.tsx`.

### How do I customize the navbar?

Edit `components/layout/Header.tsx` to add/remove navigation links:

```tsx
const navItems = [
  { href: '/blog', label: 'Blog' },
  { href: '/publications', label: 'Publications' },
  { href: '/projects', label: 'Projects' },
  { href: '/cv', label: 'CV' },
  // Add your custom link
  { href: '/teaching', label: 'Teaching' },
];
```

### How do I add a custom page?

1. Create a new route in `app/(site)/your-page/page.tsx`:

```tsx
export default function YourPage() {
  return (
    <div className="container">
      <h1>Your Custom Page</h1>
      <p>Content here...</p>
    </div>
  );
}
```

2. Add metadata:

```tsx
export const metadata = {
  title: 'Your Page Title',
  description: 'Page description',
};
```

3. Add to navigation (see above)

### Can I use a different icon library?

Yes! Ayxfolio includes Font Awesome and Tabler Icons, but you can add others:

```bash
# Install Heroicons
pnpm add @heroicons/react

# Use in components
import { AcademicCapIcon } from '@heroicons/react/24/solid'
```

### How do I customize the homepage layout?

Edit `app/(site)/page.tsx`. The homepage is composed of sections:

- Profile section
- News table
- Selected publications
- Latest posts

You can reorder, remove, or add sections by editing this file.

### Icons are not showing properly

**Check Font Awesome imports** in `styles/globals.scss`:

```scss
@use 'font-awesome/fontawesome';
@use 'font-awesome/solid';
@use 'font-awesome/brands';
@use 'font-awesome/regular';
```

**Clear cache and rebuild**:

```bash
rm -rf .next
pnpm dev
```

---

## Deployment

### Where can I deploy Ayxfolio?

Ayxfolio is extremely flexible and can be deployed to:

| Platform          | Difficulty      | Cost                | Best For                       |
| ----------------- | --------------- | ------------------- | ------------------------------ |
| **Vercel**        | ⭐ Easy         | Free tier available | Quick deployment, auto-scaling |
| **Netlify**       | ⭐ Easy         | Free tier available | Static sites, forms            |
| **GitHub Pages**  | ⭐⭐ Medium     | Free                | Personal sites, open source    |
| **Docker**        | ⭐⭐⭐ Advanced | Varies              | Self-hosted, full control      |
| **Railway**       | ⭐ Easy         | Pay-as-you-go       | Quick prototypes               |
| **Render**        | ⭐⭐ Easy       | Free tier available | Full-stack apps                |
| **AWS/Azure/GCP** | ⭐⭐⭐⭐ Expert | Varies              | Enterprise, high-traffic       |

### How do I deploy to Vercel? (Recommended)

**Method 1: One-Click Deploy**

1. Click the deploy button in README
2. Connect your GitHub account
3. Configure environment variables (optional)
4. Deploy! (takes ~2 minutes)

**Method 2: Manual**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Configure:
   - Root Directory: `next-app`
   - Build Command: `pnpm build`
   - Output Directory: `.next`
6. Click "Deploy"

**Automatic deployments**: Every push to `main` triggers a new deployment.

### How do I deploy to GitHub Pages?

1. Update `next.config.mjs` for static export:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/your-repo-name' : '',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
```

2. Build:

```bash
pnpm build
```

3. Deploy the `out/` folder to GitHub Pages branch

4. **Or use GitHub Actions**: Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v3
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

### How do I use a custom domain?

**For Vercel:**

1. Go to Project Settings → Domains
2. Add your domain (e.g., `yourname.com`)
3. Update DNS records as instructed
4. Wait for DNS propagation (1-48 hours)

**DNS Configuration:**

```
Type  Name  Value
A     @     76.76.21.21
CNAME www   cname.vercel-dns.com
```

**For GitHub Pages:**

1. Add `CNAME` file to `public/`:
   ```
   yourname.com
   ```
2. Update DNS with your domain registrar:
   ```
   Type  Name  Value
   A     @     185.199.108.153
   A     @     185.199.109.153
   A     @     185.199.110.153
   A     @     185.199.111.153
   ```

### My site works locally but not after deployment

**Common causes:**

1. **Environment variables not set**
   - Add env vars in your hosting platform
   - Check for `NEXT_PUBLIC_` prefix

2. **Image paths incorrect**

   ```tsx
   // ❌ Wrong
   <img src="../img/photo.jpg" />

   // ✅ Correct
   <img src="/img/photo.jpg" />
   ```

3. **Base path configuration** (for subdirectory deployments)
   - Set `basePath` in `next.config.mjs`

4. **Build errors**
   - Check build logs in your deployment platform
   - Run `pnpm build` locally first

### How do I set up environment variables in production?

**Vercel:**

1. Project Settings → Environment Variables
2. Add key-value pairs
3. Redeploy

**Netlify:**

1. Site Settings → Build & Deploy → Environment
2. Add variables
3. Trigger new deploy

**Docker:**

```dockerfile
ENV NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Or use `.env.production`:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Can I deploy to a subdirectory?

Yes! Update `next.config.mjs`:

```js
const nextConfig = {
  basePath: '/subfolder',
  assetPrefix: '/subfolder',
};
```

All routes will be prefixed with `/subfolder`.

### How do I enable HTTPS?

Most platforms (Vercel, Netlify, GitHub Pages) provide HTTPS automatically with
Let's Encrypt certificates.

For self-hosted:

```bash
# Using Certbot
sudo certbot --nginx -d yoursite.com
```

---

## Troubleshooting

### Build fails with memory error

**Cause**: Node.js running out of memory during build

**Solution**: Increase memory limit

```bash
# Temporary
NODE_OPTIONS="--max-old-space-size=4096" pnpm build

# Permanent: Add to package.json
{
  "scripts": {
    "build": "NODE_OPTIONS='--max-old-space-size=4096' next build"
  }
}
```

### Images not loading in production

**Cause**: Incorrect paths or missing optimization

**Solution**:

1. Ensure images are in `public/` directory
2. Use absolute paths starting with `/`
3. For external images, configure `next.config.mjs`:

```js
module.exports = {
  images: {
    domains: ['example.com'],
  },
};
```

### Dark mode flickers on page load

**Cause**: Theme loads after initial render

**Solution**: This is handled by the inline script in `app/layout.tsx`. Ensure
it's present in the `<head>`:

```tsx
<script
  dangerouslySetInnerHTML={{
    __html: `
      (function() {
        const theme = localStorage.getItem('theme') || 'system';
        if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      })();
    `,
  }}
/>
```

### My site is very slow

**Check these issues:**

1. **Unoptimized images**
   - Use Next.js `<Image>` component
   - Compress images before upload

2. **Too many dependencies**

   ```bash
   pnpm audit
   npm-check-updates -u
   ```

3. **No caching**
   - Ensure CDN is configured
   - Check cache headers

4. **Large bundle size**

   ```bash
   pnpm build
   # Check bundle analyzer output
   ```

5. **Blocking scripts**
   - Load scripts asynchronously
   - Defer non-critical JavaScript

### TypeScript errors after updating

**Solution**:

```bash
# Update TypeScript
pnpm add -D typescript@latest

# Clear cache
rm -rf .next node_modules
pnpm install

# Check for errors
pnpm typecheck
```

### ESLint or Prettier errors

**Solution**:

```bash
# Fix auto-fixable issues
pnpm lint --fix
pnpm format

# If issues persist, check config files
# .eslintrc.json, .prettierrc
```

### Hot reload stopped working

**Causes & Solutions:**

1. **File watcher limit (Linux)**

   ```bash
   echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
   sudo sysctl -p
   ```

2. **Cache corruption**

   ```bash
   rm -rf .next
   pnpm dev
   ```

3. **Port conflict**
   ```bash
   pnpm dev -- -p 3001
   ```

### BibTeX publications not showing

**Check:**

1. File exists: `content/_bibliography/papers.bib`
2. Valid BibTeX syntax (no unclosed braces)
3. Required fields: `title`, `author`, `year`
4. Run `pnpm dev` to see parsing errors

### Search not working

**Causes:**

1. Search index not built
2. Missing `NEXT_PUBLIC_` env var (if configured)
3. JavaScript disabled in browser

**Solution**: Clear cache and rebuild

```bash
rm -rf .next
pnpm build
```

---

## Migration from al-folio

### Is content compatible with al-folio?

**Mostly yes!** These can be copied directly:

- ✅ BibTeX files (`_bibliography/*.bib`)
- ✅ Blog posts (`_posts/*.md`)
- ✅ Projects (`_projects/*.md`)
- ✅ News (`_news/*.md`)
- ✅ CV data (`_data/cv.yml`)
- ✅ Images and PDFs

**Need conversion:**

- ⚠️ Liquid templates → React components
- ⚠️ Jekyll config (`_config.yml`) → `lib/config/site.ts`
- ⚠️ Custom plugins → JavaScript utilities

### How do I convert Liquid syntax?

Common conversions:

```liquid
<!-- Liquid (al-folio) -->
{{ site.title }}
{% if page.featured %}...{% endif %}
{% for post in site.posts %}...{% endfor %}

<!-- React (Ayxfolio) -->
{siteConfig.title}
{page.featured && ...}
{posts.map(post => ...)}
```

### Can I keep my al-folio repository?

Yes! Two strategies:

**Strategy 1: Separate repositories**

- Keep al-folio at `username.github.io`
- Deploy Ayxfolio to Vercel with custom domain

**Strategy 2: Side-by-side**

- Keep al-folio in `main` branch
- Put Ayxfolio in `nextjs` branch
- Use subdirectory deployment

### How long does migration take?

- **Basic migration**: 30 minutes - 2 hours
- **Full customization**: 1-3 days
- **Custom features**: Varies

### Do I lose any features when migrating?

**You gain:**

- ⚡ Faster performance
- 🎯 Type safety
- 🛠️ Modern tooling
- 🚀 Flexible deployment

**You lose:**

- GitHub Pages native Jekyll integration (but can still use GH Pages)
- Jekyll plugins (must recreate as JS if needed)

### Can I migrate incrementally?

Yes! Recommended approach:

1. **Day 1**: Set up Ayxfolio, copy basic content
2. **Day 2**: Migrate publications and CV
3. **Day 3**: Migrate blog posts
4. **Day 4**: Customize theme and styling
5. **Day 5**: Test and deploy

### Where can I get help with migration?

- 📖 [Migration Guide](MIGRATION.md) - Detailed walkthrough
- 💬
  [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions) -
  Ask questions
- 🐛 [Open an issue](https://github.com/ayushmorbar/ayx-folio/issues) - Report
  migration problems

---

## Performance & SEO

### How fast is Ayxfolio?

**Lighthouse Scores (typical):**

- Performance: 95-100
- Accessibility: 95-100
- Best Practices: 95-100
- SEO: 95-100

**Load times:**

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Cumulative Layout Shift: < 0.1

### How do I improve SEO?

**Built-in SEO features:**

- ✅ Automatic sitemap generation
- ✅ robots.txt
- ✅ Open Graph meta tags
- ✅ Twitter Cards
- ✅ Structured data (JSON-LD)
- ✅ RSS feed

**Additional optimization:**

1. **Add meta descriptions** to all pages:

```tsx
export const metadata = {
  description: 'Your page description here',
};
```

2. **Optimize images**:
   - Use WebP format
   - Add alt text
   - Compress before upload

3. **Use semantic HTML**:
   - Proper heading hierarchy (H1 → H2 → H3)
   - Meaningful link text
   - ARIA labels where needed

4. **Submit sitemap** to search engines:
   - Google Search Console: `yoursite.com/sitemap.xml`
   - Bing Webmaster Tools

### Does Ayxfolio support Google Scholar?

Yes! Publications are automatically indexed if:

1. Proper meta tags are present (included by default)
2. Site is publicly accessible
3. PDF links work correctly

To optimize for Google Scholar:

- Use semantic HTML
- Include full citations
- Link to PDFs
- Use DOIs when available

### How do I add Google Analytics?

1. Get your GA4 measurement ID from Google Analytics

2. Add to `.env.local`:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Analytics component auto-loads in `app/layout.tsx`

### Can I use other analytics platforms?

Yes! Supported/easy to add:

- Google Analytics 4 (built-in)
- Plausible Analytics
- Fathom Analytics
- Umami
- Simple Analytics

Example for Plausible:

```tsx
// app/layout.tsx
<Script
  defer
  data-domain="yourdomain.com"
  src="https://plausible.io/js/script.js"
/>
```

### How do I optimize images?

**Best practices:**

1. Use Next.js `<Image>` component
2. Serve WebP/AVIF formats
3. Lazy load below-the-fold images
4. Use appropriate dimensions
5. Compress before upload (tinypng.com, squoosh.app)

**Example:**

```tsx
import Image from 'next/image';

<Image
  src="/img/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  placeholder="blur"
/>;
```

---

## Features

### How do I enable comments (Giscus)?

1. Install Giscus GitHub App on your repository
2. Go to [giscus.app](https://giscus.app)
3. Configure and get your settings
4. Add to `.env.local`:

```env
NEXT_PUBLIC_GISCUS_REPO=username/repo
NEXT_PUBLIC_GISCUS_REPO_ID=R_xxxxx
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=DIC_xxxxx
```

5. Enable in post frontmatter:

```yaml
---
giscus_comments: true
---
```

### How does the search feature work?

Press `Ctrl+K` (or `Cmd+K` on Mac) to open the command palette.

**Features:**

- Full-text search across all pages
- Fuzzy matching
- Keyboard navigation
- Recent searches

**To customize**, edit `components/shared/SearchModal.tsx`.

### Can I add a contact form?

Yes! Options:

**Option 1: Formspree**

```tsx
<form action="https://formspree.io/f/YOUR_ID" method="POST">
  <input type="email" name="email" />
  <textarea name="message"></textarea>
  <button type="submit">Send</button>
</form>
```

**Option 2: Netlify Forms** (if using Netlify)

```tsx
<form name="contact" method="POST" data-netlify="true">
  {/* form fields */}
</form>
```

**Option 3: Custom API Route**

```tsx
// app/api/contact/route.ts
export async function POST(request: Request) {
  // Handle form submission
}
```

### How do I add math equations?

Math is supported via KaTeX:

**Inline math:**

```markdown
The equation $E = mc^2$ is famous.
```

**Block math:**

```markdown
$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
```

**In React components:**

```tsx
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

<BlockMath math="E = mc^2" />;
```

### Can I use Mermaid diagrams?

Yes! In markdown:

````markdown
```mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Do something]
    B -->|No| D[Do something else]
```
````

### How do I add charts and visualizations?

Ayxfolio includes multiple charting libraries:

**Chart.js:**

```tsx
import { Line } from 'react-chartjs-2';

<Line data={...} options={...} />
```

**Plotly:**

```tsx
import Plot from 'react-plotly.js';

<Plot data={[...]} layout={...} />
```

**Vega-Lite:**

```tsx
import VegaLite from 'react-vega-lite';

<VegaLite spec={...} />
```

### Does it support multiple languages (i18n)?

Not built-in yet, but you can add:

1. Install next-intl:

```bash
pnpm add next-intl
```

2. Configure in `next.config.mjs`
3. Create language files

This is a planned feature for future releases.

---

## Additional Help

### Where can I find more help?

- 📖 **Documentation**: Read all docs in `/docs` folder
- 💬 **Discussions**:
  [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
- 🐛 **Issues**:
  [GitHub Issues](https://github.com/ayushmorbar/ayx-folio/issues)
- 🎓 **Examples**: Check the demo site source code

### How do I report a bug?

1. Check if it's already reported in
   [Issues](https://github.com/ayushmorbar/ayx-folio/issues)
2. If not,
   [open a new issue](https://github.com/ayushmorbar/ayx-folio/issues/new)
3. Include:
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots (if applicable)
   - Environment (OS, Node version, browser)
   - Error messages

### How can I contribute?

See [CONTRIBUTING.md](CONTRIBUTING.md) for:

- Code of conduct
- Development setup
- Coding standards
- Pull request process

### Is there a community?

Yes! Join us:

- 💬 [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
- ⭐ [Star the repo](https://github.com/ayushmorbar/ayxfolio)
- 🐦 Share your site (coming soon: showcase page)

---

<div align="center">

**Still have questions?**

[💬 Ask in Discussions](https://github.com/ayushmorbar/ayx-folio/discussions) •
[📖 Read the Docs](README.md) •
[🐛 Report an Issue](https://github.com/ayushmorbar/ayx-folio/issues)

</div>

### Images not loading in production

Ensure images are in the `public/` directory and paths start with `/`.

### Dark mode flickers on page load

This is handled by the inline theme script in `layout.tsx`. If you see flicker,
ensure the script is not removed.

---

## Migration

### Can I migrate from al-folio?

Yes! See our [Migration Guide](MIGRATION.md) for step-by-step instructions.

### Are all al-folio features supported?

Most features are supported:

| Feature            | Status    |
| ------------------ | --------- |
| Blog               | ✅        |
| Publications       | ✅        |
| CV                 | ✅        |
| Projects           | ✅        |
| News               | ✅        |
| Dark Mode          | ✅        |
| Search             | ✅        |
| Comments           | ✅        |
| Math (KaTeX)       | ✅        |
| Diagrams (Mermaid) | 🚧 Coming |

---

## Still Have Questions?

- [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
- [GitHub Issues](https://github.com/ayushmorbar/ayx-folio/issues)
