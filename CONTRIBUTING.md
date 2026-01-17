# Contributing to Ayxfolio

Thank you for your interest in contributing to Ayxfolio! This document provides
guidelines and instructions for contributing.

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or later
- pnpm 9.x or later
- Git

### Development Setup

1. **Fork the repository**

2. **Clone your fork**

   ```bash
   git clone https://github.com/ayushmorbar/ayxfolio.git
   cd ayx-folio/next-app
   ```

3. **Install dependencies**

   ```bash
   pnpm install
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

## 📝 Making Changes

### Code Style

- **TypeScript**: Use strict typing, avoid `any`
- **Components**: Use functional components with hooks
- **Naming**: PascalCase for components, camelCase for functions
- **Files**: Match component name (e.g., `Header.tsx` → `Header`)

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: formatting changes
refactor: code restructuring
test: add tests
chore: maintenance
```

### Pull Request Process

1. **Create a branch**

   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make changes and test**

   ```bash
   pnpm lint
   pnpm typecheck
   pnpm build
   ```

3. **Commit with clear message**

   ```bash
   git commit -m "feat: add awesome feature"
   ```

4. **Push and create PR**

   ```bash
   git push origin feature/your-feature
   ```

5. **Fill out the PR template**

## 🐛 Reporting Bugs

Please include:

- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/OS information

## 💡 Feature Requests

Open an issue with:

- Clear description of the feature
- Use case and benefits
- Possible implementation approach

## 📄 License

By contributing, you agree that your contributions will be licensed under the
Apache 2.0 License.

## 🙏 Thank You!

We appreciate your time and effort in making Ayxfolio better!
