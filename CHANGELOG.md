# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-01-17

### Added

- **Initial Release** - Complete Next.js 16 port of al-folio
- **Core Pages**: Homepage, Publications, Blog, Projects, CV, Teaching,
  Repositories, Books, News, People
- **Interactive Features**: Search modal (Ctrl+K), theme toggle, copy code,
  image zoom, Giscus comments
- **SEO**: RSS feed, sitemap.xml, robots.txt, Open Graph metadata
- **Documentation**: README, INSTALL, CUSTOMIZE, FAQ guides
- **DevOps**: Docker, GitHub Actions CI, Vercel config, devcontainer

### Tech Stack

- Next.js 16.1.1
- React 19.2.3
- TypeScript 5.9.3
- pnpm 9.15.0
- SCSS with Bootstrap-compatible utilities

### Migration from al-folio

This release is a complete port of
[al-folio](https://github.com/alshedivat/al-folio) Jekyll theme to Next.js,
maintaining visual parity while leveraging modern React patterns.

---

## [Unreleased]

### Planned

- [ ] MDX content support
- [ ] Improved accessibility
- [ ] Performance optimizations
- [ ] E2E testing with Playwright
