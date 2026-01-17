# FAQ

Frequently asked questions about Ayxfolio.

## General

### What is Ayxfolio?

Ayxfolio is a modern academic portfolio template built with Next.js, TypeScript, and Tailwind CSS. It's inspired by [al-folio](https://github.com/alshedivat/al-folio) but rebuilt from scratch with modern web technologies.

### How is it different from al-folio?

| Feature | al-folio | Ayxfolio |
|---------|----------|----------|
| Framework | Jekyll (Ruby) | Next.js (React) |
| Language | Liquid/Ruby | TypeScript |
| Styling | SCSS/Bootstrap | Tailwind CSS v4 |
| Build time | Slower | Much faster |
| Interactivity | Limited | Rich (React) |
| Timeline | No | Yes ✨ |
| Dark mode | Basic | System-aware |

### Is it free?

Yes! Ayxfolio is open source under the MIT license.

---

## Installation

### What Node.js version do I need?

Node.js 18 or higher is required.

### Can I use npm instead of pnpm?

Yes, but pnpm is recommended for faster installs:

```bash
npm install
npm run dev
```

### Why do I get dependency errors?

Try clearing your cache:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## Content

### How do I add a new blog post?

Create a file in `content/_posts/`:

```markdown
---
title: My Post Title
date: 2024-01-15
---

Content here
```

### How do I add publications?

Add BibTeX entries to `content/_bibliography/papers.bib`.

### Can I use MDX?

Yes! Rename your files to `.mdx` and import components.

---

## Customization

### How do I change the color scheme?

Edit `styles/tailwind.css`:

```css
@theme {
  --color-orange-color: #your-color;
}
```

### How do I add a new page?

Create a new folder in `app/(site)/yourpage/page.tsx`:

```tsx
export default function YourPage() {
  return <div>Your content</div>;
}
```

### How do I modify navigation?

Edit `components/layout/Header.tsx` and update the `navItems` array.

---

## Deployment

### Where can I deploy?

- Vercel (recommended)
- Netlify
- Cloudflare Pages
- Any Node.js host
- Docker

### Do I need a server?

For static export, no. For ISR/SSR features, yes (or use Vercel/Netlify).

### How do I add a custom domain?

See [[Deployment]] for detailed instructions.

---

## Features

### How do I enable comments?

1. Enable GitHub Discussions on your repo
2. Configure Giscus at giscus.app
3. Add environment variables

See [[Comments]] for details.

### How do I add analytics?

Set `NEXT_PUBLIC_GA_ID` environment variable. See [[Analytics]].

### Can I disable dark mode?

You can set a default theme, but the toggle will still work. To completely disable, modify the ThemeProvider.

---

## Troubleshooting

### Build fails with TypeScript errors

Run `pnpm typecheck` to see detailed errors. Most issues are:
- Missing imports
- Type mismatches
- Undefined variables

### Images not loading

1. Check file path (should start with `/`)
2. Verify file exists in `public/`
3. Check file extension

### Styles not updating

Clear Next.js cache:

```bash
rm -rf .next
pnpm dev
```

---

## Getting Help

- 📚 [Documentation](Home)
- 🐛 [GitHub Issues](https://github.com/ayushmorbar/ayxfolio/issues)
- 💬 [Discussions](https://github.com/ayushmorbar/ayxfolio/discussions)
