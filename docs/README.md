# Documentation

Welcome to Ayxfolio documentation!

## Quick Links

| Topic | Description |
|-------|-------------|
| **[Wiki Home](./wiki/Home.md)** | Full documentation index |
| **[Installation](./wiki/Installation.md)** | Getting started guide |
| **[Configuration](./wiki/Configuration.md)** | Site settings |
| **[Content Guide](./wiki/Content.md)** | Adding blog posts, publications |
| **[Theming](./wiki/Theming.md)** | Colors, fonts, dark mode |
| **[Deployment](./wiki/Deployment.md)** | Deploy to production |
| **[FAQ](./wiki/FAQ.md)** | Common questions |
| **[Troubleshooting](./wiki/Troubleshooting.md)** | Problem solving |

## Documentation Structure

```
docs/
├── wiki/                # GitHub Wiki source files
│   ├── Home.md         # Wiki homepage
│   ├── Installation.md # Setup guide
│   ├── Configuration.md
│   ├── Content.md
│   ├── Theming.md
│   ├── Navigation.md
│   ├── Components.md
│   ├── SEO.md
│   ├── Analytics.md
│   ├── Comments.md
│   ├── Timeline.md
│   ├── Deployment.md
│   ├── Project-Structure.md
│   ├── FAQ.md
│   ├── Troubleshooting.md
│   ├── Contributing.md
│   ├── Code-of-Conduct.md
│   └── _Sidebar.md     # Wiki navigation
│
└── [legacy docs]        # Original al-folio docs (reference)
```

## Using as GitHub Wiki

To publish these docs as a GitHub Wiki:

1. Enable Wiki in your repository settings
2. Clone the wiki repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.wiki.git
   ```
3. Copy wiki files:
   ```bash
   cp docs/wiki/*.md YOUR_REPO.wiki/
   ```
4. Push to wiki:
   ```bash
   cd YOUR_REPO.wiki
   git add .
   git commit -m "Add documentation"
   git push
   ```

## Contributing to Docs

1. Edit files in `docs/wiki/`
2. Follow markdown best practices
3. Keep articles focused and concise
4. Include code examples where helpful
5. Update `_Sidebar.md` for new pages
