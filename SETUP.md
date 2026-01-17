# Getting Started with Ayxfolio

Welcome to **Ayxfolio**, a modern academic portfolio template built with Next.js 16, TypeScript, and Tailwind CSS v4.

This guide will help you set up and customize your portfolio in minutes.

---

## Prerequisites

- **Node.js**: `>=20.9.0` ([Download](https://nodejs.org))
- **pnpm**: Package manager ([Install](https://pnpm.io/installation))
- **Git**: Version control ([Download](https://git.sh.com))

---

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/ayushmorbar/ayxfolio.git
cd ayxfolio
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

**Minimum required configuration**:

```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 4. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Essential Configuration

### Update Site Information

Edit `lib/config/site.ts`:

```typescript
export const siteConfig: SiteConfig = {
  // Basic Info
  title: 'Your Name',
  firstName: 'Your',
  middleName: 'R.',
  lastName: 'Name',
  description: 'Your academic portfolio description',
  url: 'https://your-domain.com',
  
  // Social Links
  socials: {
    email: 'your.email@university.edu',
    github: 'your-github-username',
    scholar: 'your-google-scholar-id',
    // ...
  },
};
```

### Add Your Content

1. **Profile Image**: Replace `public/assets/img/prof_pic.jpg`
2. **CV/Resume**: Add `public/assets/pdf/your-cv.pdf`
3. **Publications**: Edit `content/_bibliography/papers.bib`
4. **Blog Posts**: Add markdown files to `content/_posts/`
5. **Projects**: Add markdown files to `content/_projects/`

---

## Optional Features

### Enable Comments (Giscus)

1. Go to [giscus.app](https://giscus.app)
2. Follow the setup wizard
3. Add to `.env.local`:

```env
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=your-repo-id
NEXT_PUBLIC_GISCUS_CATEGORY=Comments
NEXT_PUBLIC_GISCUS_CATEGORY_ID=your-category-id
```

### Enable Analytics

Add your Google Analytics ID to `.env.local`:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Increase GitHub API Rate Limit

Create a [GitHub Personal Access Token](https://github.com/settings/tokens) (read-only, public repos) and add to `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

This increases API rate limit from 60 to 5000 requests/hour for the `RepoCard` component.

---

## Building for Production

### Test the Build

```bash
pnpm build
pnpm start
```

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ayushmorbar/ayxfolio)

1. Click the button above or go to [vercel.com](https://vercel.com)
2. Import your repository
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables in Vercel

Go to **Settings → Environment Variables** and add all variables from your `.env.local`.

---

## Troubleshooting

### Build Fails with Type Errors

Run type checking to see errors:

```bash
pnpm typecheck
```

### Giscus Comments Not Showing

1. Ensure your repository is public
2. Enable GitHub Discussions on your repo
3. Verify all 4 Giscus environment variables are set
4. Check browser console for errors

### Images Not Loading

- Ensure images are in `public/assets/img/`
- Use the `resolveImagePath` utility for dynamic paths
- Check `next.config.mjs` for image domains if using external images

---

## Next Steps

- 📖 Read [CUSTOMIZATION.md](./CUSTOMIZATION.md) for detailed customization options
- 🎨 Customize colors in `styles/tailwind.css`
- 📝 Add your content to `content/` directories
- 🚀 Deploy to production

---

## Support

- 📚 **Documentation**: [docs/](./docs/)
- 🐛 **Issues**: [GitHub Issues](https://github.com/ayushmorbar/ayxfolio/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/ayushmorbar/ayxfolio/discussions)

---

**Built with**:
- [Next.js 16](https://nextjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vercel Analytics](https://vercel.com/analytics)

Inspired by [al-folio](https://github.com/alshedivat/al-folio).
