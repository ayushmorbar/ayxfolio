# Contributing to Ayxfolio

Thank you for your interest in contributing to Ayxfolio! 🎉

---

## Code of Conduct

We are committed to providing a welcoming and inclusive experience. Please be
respectful and constructive in all interactions.

---

## How to Contribute

### Reporting Bugs

1. Check [existing issues](https://github.com/ayushmorbar/ayx-folio/issues)
   first
2. Create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, Node version, browser)

### Suggesting Features

Open a [discussion](https://github.com/ayushmorbar/ayx-folio/discussions) with:

- Problem you're trying to solve
- Proposed solution
- Alternatives considered

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `pnpm lint && pnpm test`
5. Commit with conventional commits: `feat: add amazing feature`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

---

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/ayx-folio.git
cd ayx-folio/next-app

# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

---

## Code Style

### TypeScript

- Use TypeScript for all new code
- Define explicit types (avoid `any`)
- Use interfaces over types for object shapes
- Export types from dedicated files

```typescript
// ✅ Good
interface PublicationProps {
  title: string;
  authors: Author[];
  year: number;
}

// ❌ Avoid
const publication: any = { ... };
```

### React

- Use functional components with hooks
- Keep components focused (single responsibility)
- Extract reusable logic into custom hooks
- Prefer composition over inheritance

```tsx
// ✅ Good
function PublicationCard({ publication }: PublicationCardProps) {
  const [expanded, setExpanded] = useState(false);
  return (/* ... */);
}

// ❌ Avoid
class PublicationCard extends React.Component { ... }
```

### Styling

- Use SCSS with BEM naming: `block__element--modifier`
- Use CSS variables for colors
- Keep styles scoped and modular

```scss
// ✅ Good
.publication-card {
  &__title { ... }
  &__authors { ... }
  &--featured { ... }
}

// ❌ Avoid
.pubCard .title { ... }
```

---

## Commit Messages

Follow [Conventional Commits](https://conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting (no code change)
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

**Examples:**

```
feat(blog): add reading time estimation
fix(cv): correct sidebar sticky behavior
docs: update installation instructions
```

---

## Project Structure

```
next-app/
├── app/                    # Routes (App Router)
├── components/             # React components
│   ├── blog/               # Blog-specific
│   ├── cv/                 # CV-specific
│   ├── layout/             # Header, Footer
│   ├── publications/       # Publications-specific
│   └── shared/             # Reusable components
├── content/                # Content files
├── lib/                    # Utilities
│   ├── bibtex/             # BibTeX parser
│   ├── config/             # Site config
│   ├── content/            # Content loaders
│   └── theme/              # Theme provider
└── styles/                 # SCSS styles
```

---

## Testing

```bash
# Run linter
pnpm lint

# Type check
pnpm type-check

# Run tests (if available)
pnpm test
```

---

## Documentation

When adding features, please update:

- `README.md` - Feature overview
- `docs/CUSTOMIZE.md` - Usage instructions
- Code comments for complex logic

---

## Need Help?

- [Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
- [Issues](https://github.com/ayushmorbar/ayx-folio/issues)

---

## License

By contributing, you agree that your contributions will be licensed under the
MIT License.
