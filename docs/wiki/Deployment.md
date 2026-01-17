# Deployment

Deploy Ayxfolio to your favorite hosting platform.

## Recommended: Vercel

The easiest way to deploy - zero configuration required.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ayushmorbar/ayxfolio)

### Manual Vercel Deployment

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variables
5. Deploy!

### Environment Variables on Vercel

Go to Project Settings → Environment Variables:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=...
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=...
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Netlify

```bash
# Build command
pnpm build

# Publish directory
.next
```

Or use the Netlify CLI:

```bash
npm i -g netlify-cli
netlify init
netlify deploy --prod
```

---

## Cloudflare Pages

1. Connect your GitHub repository
2. Set build settings:
   - Build command: `pnpm build`
   - Build output: `.next`
3. Add environment variables
4. Deploy

---

## Self-Hosted (Docker)

```dockerfile
# Dockerfile included in repo
docker build -t ayxfolio .
docker run -p 3000:3000 ayxfolio
```

Or use docker-compose:

```bash
docker-compose up -d
```

---

## Custom Domain

### On Vercel
1. Project Settings → Domains
2. Add your domain
3. Update DNS records

### DNS Records

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | ✅ | Your production URL |
| `NEXT_PUBLIC_GISCUS_REPO` | | Comments repo |
| `NEXT_PUBLIC_GISCUS_REPO_ID` | | Repo ID |
| `NEXT_PUBLIC_GISCUS_CATEGORY` | | Category name |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | | Category ID |
| `NEXT_PUBLIC_GA_ID` | | Google Analytics |
| `GITHUB_TOKEN` | | GitHub API (rate limits) |

---

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Check dark mode toggle works
- [ ] Test search functionality
- [ ] Verify analytics tracking
- [ ] Check comments integration
- [ ] Test mobile responsiveness
- [ ] Validate OpenGraph images
- [ ] Submit to Google Search Console
