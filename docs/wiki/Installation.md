# Installation

Get Ayxfolio running in under 5 minutes.

## Prerequisites

- **Node.js** 18+ 
- **pnpm** (recommended) or npm/yarn
- **Git**

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/ayushmorbar/ayxfolio.git my-portfolio
cd my-portfolio
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your settings:

```env
# Required
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional - Comments
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=your-repo-id
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=your-category-id

# Optional - Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 4. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## Next Steps

- **[Configuration](Configuration.md)** - Customize site settings
- **[Content](Content.md)** - Add your own content
- **[Deployment](Deployment.md)** - Go live!

---

## Troubleshooting

### Common Issues

**Port already in use:**
```bash
pnpm dev -p 3001
```

**Node version mismatch:**
```bash
nvm use 18
```

**Cache issues:**
```bash
pnpm clean
pnpm install
```

See [Troubleshooting](Troubleshooting.md) for more solutions.
