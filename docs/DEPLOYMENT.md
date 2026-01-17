# Deployment Guide

This guide covers deploying Ayxfolio to various platforms.

## Vercel (Recommended)

Vercel is the easiest and fastest way to deploy.

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ayushmorbar/ayxfolio)

### Manual Deploy

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Set root directory to `next-app`
5. Click Deploy

### Environment Variables

Set these in Vercel dashboard if needed:

| Variable                  | Description         |
| ------------------------- | ------------------- |
| `NEXT_PUBLIC_GA_ID`       | Google Analytics ID |
| `NEXT_PUBLIC_GISCUS_REPO` | Giscus repo         |

---

## Docker

### Build and Run

```bash
cd next-app

# Build image
docker build -t ayxfolio .

# Run container
docker run -p 3000:3000 ayxfolio
```

### Docker Compose

```bash
# Production
docker-compose up -d

# Development
docker-compose --profile dev up
```

---

## GitHub Pages

For static export to GitHub Pages:

1. Update `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/repo-name', // your repo name
  images: { unoptimized: true },
};
export default nextConfig;
```

2. Build:

```bash
pnpm build
```

3. Deploy the `out/` folder to GitHub Pages

---

## Cloudflare Pages

1. Connect your GitHub repository
2. Set build command: `pnpm build`
3. Set output directory: `.next`
4. Set root directory: `next-app`

---

## Netlify

1. Connect your GitHub repository
2. Set build command: `cd next-app && pnpm build`
3. Set publish directory: `next-app/.next`

Add `netlify.toml`:

```toml
[build]
  command = "cd next-app && pnpm build"
  publish = "next-app/.next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## Self-Hosted (VPS)

### PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Build
cd next-app
pnpm build

# Start with PM2
pm2 start pnpm --name "ayxfolio" -- start

# Save process list
pm2 save
pm2 startup
```

### Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown

### Self-Hosted

1. Point DNS A record to your server IP
2. Use Certbot for SSL: `certbot --nginx -d yourdomain.com`
