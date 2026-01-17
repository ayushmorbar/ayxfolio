# Troubleshooting

Common issues and their solutions.

## Build Errors

### "Module not found"

```
Error: Cannot find module '@/components/...'
```

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
```

### TypeScript Errors

```
Type 'X' is not assignable to type 'Y'
```

**Solution:**
1. Run `pnpm typecheck` for detailed output
2. Check import statements
3. Verify function signatures match

### "Port already in use"

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Use different port
pnpm dev -p 3001

# Or kill the process (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## Runtime Errors

### "Hydration mismatch"

**Cause:** Server and client render different content.

**Solutions:**
1. Wrap dynamic content in `useEffect`
2. Use `suppressHydrationWarning` for expected differences
3. Check for `typeof window !== 'undefined'` guards

### "ResizeObserver loop error"

**Cause:** Layout shifts during resize observation.

**Solution:** Usually safe to ignore, but can be suppressed:
```typescript
// In your component
useEffect(() => {
  const ro = new ResizeObserver(() => {});
  // ...
}, []);
```

---

## Styling Issues

### Styles not applying

**Solutions:**
1. Clear Next.js cache: `rm -rf .next`
2. Check class names for typos
3. Verify Tailwind config includes your files
4. Check dark mode classes

### Dark mode not working

**Check:**
1. `ThemeProvider` is wrapping your app
2. `data-theme` attribute is set on `<html>`
3. Dark mode classes use `dark:` prefix

---

## Content Issues

### Blog posts not showing

**Check:**
1. File is in `content/_posts/`
2. Filename format: `YYYY-MM-DD-slug.md`
3. Frontmatter is valid YAML
4. `date` field is set

### Publications not rendering

**Check:**
1. BibTeX syntax is valid
2. File is in `content/_bibliography/`
3. Entry has required fields (title, author, year)

### Images not displaying

**Check:**
1. Path starts with `/` (e.g., `/assets/img/photo.jpg`)
2. File exists in `public/` directory
3. File extension is correct
4. No special characters in filename

---

## Deployment Issues

### Build fails on Vercel

**Common causes:**
1. Missing environment variables
2. Node version mismatch (use 18+)
3. Dependency issues

**Solution:**
```bash
# Test production build locally
pnpm build
```

### Environment variables not working

**Check:**
1. Variables start with `NEXT_PUBLIC_` for client-side access
2. Variables are set in deployment platform
3. Restart development server after changes

---

## Performance Issues

### Slow build times

**Solutions:**
1. Use Turbopack (default in dev)
2. Reduce image sizes
3. Check for large dependencies
4. Use incremental builds

### Large bundle size

**Check:**
1. Run `pnpm analyze` (if configured)
2. Dynamic import heavy components
3. Remove unused dependencies

---

## Getting Help

If your issue isn't listed:

1. **Search Issues**: [GitHub Issues](https://github.com/ayushmorbar/ayxfolio/issues)
2. **Ask Question**: [GitHub Discussions](https://github.com/ayushmorbar/ayxfolio/discussions)
3. **Check Logs**: Browser console, terminal output

When reporting issues, include:
- Node.js version (`node -v`)
- pnpm version (`pnpm -v`)
- Error message (full stack trace)
- Steps to reproduce
