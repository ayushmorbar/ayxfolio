# Installation Guide

Complete guide to getting Ayxfolio up and running on your machine. Choose the
installation method that best fits your workflow.

<!--ts-->

- [Installation Guide](#installation-guide)
  - [Prerequisites](#prerequisites)
  - [Quick Installation](#quick-installation)
  - [Installation Methods](#installation-methods)
    - [Method 1: Local Development (Recommended)](#method-1-local-development-recommended)
    - [Method 2: Docker (Easiest)](#method-2-docker-easiest)
    - [Method 3: GitHub Codespaces](#method-3-github-codespaces)
    - [Method 4: VS Code Dev Container](#method-4-vs-code-dev-container)
  - [Environment Variables](#environment-variables)
  - [Verifying Installation](#verifying-installation)
  - [Production Build](#production-build)
  - [Troubleshooting](#troubleshooting)
  - [Platform-Specific Guides](#platform-specific-guides)
  - [Next Steps](#next-steps)

<!--te-->

---

## Prerequisites

Before you begin, ensure you have the following installed:

| Tool    | Version          | Check Command      | Required |
| ------- | ---------------- | ------------------ | -------- |
| Node.js | 20.9.0+          | `node --version`   | Yes      |
| pnpm    | 8.0+             | `pnpm --version`   | Yes      |
| Git     | 2.0+             | `git --version`    | Yes      |
| Docker  | 20.0+ (optional) | `docker --version` | Optional |

### Installing Node.js

Choose the method for your operating system:

#### macOS

**Option 1: Homebrew (Recommended)**

```bash
brew install node
```

**Option 2: Official Installer**

Download from [nodejs.org](https://nodejs.org/)

**Option 3: nvm (Node Version Manager)**

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20
nvm alias default 20
```

#### Windows

**Option 1: Official Installer (Easiest)**

Download from [nodejs.org](https://nodejs.org/)

**Option 2: Scoop**

```powershell
scoop install nodejs
```

**Option 3: Chocolatey**

```powershell
choco install nodejs
```

**Option 4: Windows Subsystem for Linux (WSL) - Recommended for Developers**

```bash
# In WSL terminal
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Linux

**Ubuntu/Debian:**

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Fedora/RHEL:**

```bash
sudo dnf install nodejs
```

**Arch Linux:**

```bash
sudo pacman -S nodejs npm
```

**nvm (Any Linux):**

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20
nvm alias default 20
```

### Installing pnpm

pnpm is a fast, disk space efficient package manager.

**Method 1: npm (If Node.js is already installed)**

```bash
npm install -g pnpm
```

**Method 2: Standalone Script (Recommended)**

```bash
# macOS/Linux
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Windows (PowerShell)
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

**Method 3: Homebrew (macOS)**

```bash
brew install pnpm
```

**Verify Installation:**

```bash
pnpm --version
# Should output 8.0 or higher
```

---

## Quick Installation

```bash
# 1. Clone the repository
git clone https://github.com/ayushmorbar/ayx-folio.git

# 2. Navigate to the Next.js app
cd ayx-folio/next-app

# 3. Install dependencies
pnpm install

# 4. Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Installation Methods

### Method 1: Local Development (Recommended)

Best for customization and development:

```bash
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
pnpm dev
```

### Method 2: Docker (Easiest)

**Best for:** Consistent development environments, avoiding dependency conflicts

#### Prerequisites

- Docker 20.0+ ([Install Docker](https://docs.docker.com/get-docker/))
- Docker Compose 2.0+ (included with Docker Desktop)

#### Using Docker Compose (Recommended)

```bash
# Clone repository
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio

# Start development environment
docker-compose up

# Or run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

The site will be available at [http://localhost:3000](http://localhost:3000)

#### Manual Docker Build

```bash
# Build image
docker build -t ayxfolio ./next-app

# Run container
docker run -p 3000:3000 ayxfolio

# Run with volume mount for live reload
docker run -p 3000:3000 -v $(pwd)/next-app:/app ayxfolio
```

#### Production Docker Build

```bash
# Build production image
docker build -f next-app/Dockerfile.prod -t ayxfolio:prod ./next-app

# Run production container
docker run -p 3000:3000 ayxfolio:prod
```

#### Docker Tips

- **Rebuild after dependency changes**: `docker-compose build`
- **Clear cache**: `docker-compose build --no-cache`
- **Access container shell**: `docker-compose exec app sh`
- **View container logs**: `docker logs <container-id>`

### Method 3: GitHub Codespaces

**Best for:** Cloud-based development without local setup

#### Steps

1. Navigate to
   [github.com/ayushmorbar/ayx-folio](https://github.com/ayushmorbar/ayx-folio)
2. Click the green **Code** button
3. Select the **Codespaces** tab
4. Click **Create codespace on main**
5. Wait 2-3 minutes for the environment to build
6. Once ready, the terminal will be available
7. Run:

```bash
pnpm install
pnpm dev
```

8. Click the **Ports** tab and open the forwarded port 3000

#### Features

- ✅ Pre-configured dev environment
- ✅ VS Code in the browser
- ✅ 60 hours free per month (personal accounts)
- ✅ No local setup required
- ✅ Works on any device (even tablets)

#### Tips

- Codespaces auto-save your work
- Can be stopped and resumed later
- Access from multiple devices
- Full Git integration

### Method 4: VS Code Dev Container

**Best for:** Local development with Docker but IDE comfort

#### Prerequisites

- VS Code with
  [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- Docker Desktop running

#### Steps

1. Clone the repository:

```bash
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
```

2. Open in VS Code:

```bash
code .
```

3. When prompted, click **Reopen in Container**
   - Or: Press `F1` → Type "Dev Containers: Reopen in Container"

4. Wait for container to build (first time takes 3-5 minutes)

5. Once ready, open terminal in VS Code and run:

```bash
pnpm dev
```

#### Features

- ✅ Isolated development environment
- ✅ Consistent across team members
- ✅ All dependencies pre-installed
- ✅ Extensions auto-installed
- ✅ No "works on my machine" issues

---

## Environment Variables

Create a `.env.local` file in the `next-app` directory:

```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Optional: Comments (Giscus)
NEXT_PUBLIC_GISCUS_REPO=your-username/your-repo
NEXT_PUBLIC_GISCUS_REPO_ID=R_xxxxx
NEXT_PUBLIC_GISCUS_CATEGORY_ID=DIC_xxxxx

# Optional: Newsletter
NEXT_PUBLIC_NEWSLETTER_ENDPOINT=https://your-newsletter-api.com
```

---

## Directory Structure After Installation

```
ayx-folio/
├── next-app/              # Main Next.js application ← You work here
│   ├── app/               # Routes and pages
│   ├── components/        # React components
│   ├── content/           # Your content files
│   ├── lib/               # Utilities and config
│   └── styles/            # SCSS styles
├── _includes/             # Original al-folio templates (reference)
├── _layouts/              # Original al-folio layouts (reference)
└── _sass/                 # Original al-folio styles (reference)
```

---

## Verifying Installation

After running `pnpm dev`, check the following pages:

1. **Homepage** → http://localhost:3000
2. **Blog** → http://localhost:3000/blog
3. **Publications** → http://localhost:3000/publications
4. **CV** → http://localhost:3000/cv
5. **Projects** → http://localhost:3000/projects

All pages should load without errors.

---

## Production Build

```bash
# Build for production
pnpm build

# Preview production build locally
pnpm start
```

---

## Troubleshooting

### Common Issues

#### "Module not found" errors

**Cause**: Corrupted node_modules or cache

**Solution**:

```bash
# Clear everything and reinstall
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
```

#### Port 3000 already in use

**Cause**: Another process is using port 3000

**Solution 1**: Use a different port

```bash
pnpm dev -- -p 3001
```

**Solution 2**: Kill the process using port 3000

```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### Font icons not loading

**Cause**: Font Awesome not properly imported

**Solution**: Ensure `styles/globals.scss` contains:

```scss
@use 'font-awesome/fontawesome';
@use 'font-awesome/solid';
@use 'font-awesome/brands';
```

#### SCSS compilation errors

**Cause**: Missing sass dependency

**Solution**:

```bash
pnpm install sass
```

#### Build fails with memory error

**Cause**: Node.js running out of memory

**Solution**: Increase memory limit

```bash
# Temporary (single build)
NODE_OPTIONS="--max-old-space-size=4096" pnpm build

# Permanent: Add to package.json scripts
"build": "NODE_OPTIONS='--max-old-space-size=4096' next build"
```

#### Images not loading in production

**Cause**: Incorrect image paths

**Solution**: Ensure images are in `public/` and paths start with `/`

```tsx
// ✅ Correct
<img src="/img/photo.jpg" />

// ❌ Incorrect
<img src="../img/photo.jpg" />
<img src="img/photo.jpg" />
```

#### TypeScript errors after pulling changes

**Cause**: Outdated types or dependencies

**Solution**:

```bash
pnpm install
pnpm typecheck
```

#### Dark mode flickers on page load

**Cause**: Theme script loading after page render

**Solution**: This is handled automatically in `app/layout.tsx`. If you see
flicker, ensure the inline `<script>` tag in the `<head>` is present.

#### Hot reload not working

**Cause**: File watcher limits or cache issues

**Solution**:

```bash
# Increase file watcher limit (Linux)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p

# Clear Next.js cache
rm -rf .next
pnpm dev
```

#### Permission denied errors (macOS/Linux)

**Cause**: Incorrect file permissions

**Solution**:

```bash
# Fix ownership
sudo chown -R $(whoami) next-app/

# Or use sudo for pnpm (not recommended)
sudo pnpm install
```

#### pnpm install fails on Windows

**Cause**: Long path names exceeding Windows limit

**Solution**: Enable long paths

```powershell
# Run as Administrator
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" `
-Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
```

#### Docker build fails

**Cause**: Various Docker issues

**Solutions**:

```bash
# Clear Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check Docker is running
docker info
```

### Getting Help

If none of these solutions work:

1. 🐛 **Check existing issues**:
   [GitHub Issues](https://github.com/ayushmorbar/ayx-folio/issues)
2. 💬 **Ask the community**:
   [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)
3. 🆕 **Report a bug**:
   [New Issue](https://github.com/ayushmorbar/ayx-folio/issues/new)

When reporting issues, please include:

- Operating system and version
- Node.js version (`node --version`)
- pnpm version (`pnpm --version`)
- Error message and stack trace
- Steps to reproduce

---

## Platform-Specific Guides

### Windows

#### Using WSL2 (Recommended)

For the best development experience on Windows, use WSL2:

1. **Install WSL2**:

```powershell
wsl --install
```

2. **Restart your computer**

3. **Open Ubuntu (or your preferred distro)**

4. **Follow Linux installation steps above**

#### Native Windows

If you prefer native Windows:

1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Install pnpm: `npm install -g pnpm`
3. Use PowerShell or Command Prompt
4. Clone and run as usual

**Tips for Windows:**

- Use Windows Terminal for better experience
- Consider Git Bash if you prefer Unix-like commands
- Long path names may cause issues - enable long paths (see troubleshooting)

### macOS

#### Using Homebrew (Recommended)

```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js and pnpm
brew install node pnpm

# Clone and run
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
pnpm dev
```

**Tips for macOS:**

- Use iTerm2 for better terminal experience
- Consider using nvm for multiple Node versions
- Rosetta 2 is required for M1/M2 Macs (usually auto-installed)

### Linux

#### Ubuntu/Debian

```bash
# Update package list
sudo apt update

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm
npm install -g pnpm

# Clone and run
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
pnpm dev
```

#### Fedora/RHEL/CentOS

```bash
# Install Node.js
sudo dnf install nodejs

# Install pnpm
npm install -g pnpm

# Clone and run
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
pnpm dev
```

#### Arch Linux

```bash
# Install Node.js and npm
sudo pacman -S nodejs npm

# Install pnpm
npm install -g pnpm

# Clone and run
git clone https://github.com/ayushmorbar/ayx-folio.git
cd ayx-folio/next-app
pnpm install
pnpm dev
```

**Tips for Linux:**

- Use your distribution's package manager when possible
- Consider using nvm for easier Node version management
- File watcher limits may need adjustment (see troubleshooting)

---

## Next Steps

Congratulations! You now have Ayxfolio running. Here's what to do next:

### 1. Customize Your Site

Start personalizing your portfolio:

- 📄 **Read the [Customization Guide](CUSTOMIZE.md)** - Learn how to configure
  everything
- 📝 **Edit site configuration** - Update `lib/config/site.ts` with your
  information
- 🖼️ **Add your profile picture** - Replace `public/img/prof_pic.jpg`
- 📚 **Add content** - See [Content Guide](CONTENT.md) for blog posts,
  publications, projects

### 2. Add Your Content

Populate your portfolio with your work:

- **Publications**: Edit `content/_bibliography/papers.bib`
- **Blog Posts**: Create files in `content/_posts/`
- **Projects**: Add markdown files to `content/_projects/`
- **CV**: Update `content/_data/cv.yml`
- **News**: Add announcements in `content/_news/`

### 3. Customize Appearance

Make it yours:

- 🎨 **Change theme colors** - Edit `styles/_themes.scss`
- 🖌️ **Modify layouts** - Update components in `components/`
- 📱 **Adjust responsive design** - Edit breakpoints in `styles/_variables.scss`

### 4. Deploy Your Site

Share your portfolio with the world:

- 🚀 **Deploy to Vercel** - See [Deployment Guide](DEPLOYMENT.md) (recommended)
- 🐳 **Use Docker** - Containerize for any platform
- 🌐 **Custom domain** - Connect your own domain name

### 5. Learn More

Dive deeper into features:

- 📖 **[FAQ](FAQ.md)** - Frequently asked questions
- 🛠️ **[Advanced customization](CUSTOMIZE.md#advanced)** - Custom components and
  themes
- 👥 **[Contributing](CONTRIBUTING.md)** - Help improve Ayxfolio

### Useful Commands

Keep these handy for development:

```bash
# Development
pnpm dev              # Start dev server
pnpm dev -- -p 3001   # Use different port

# Building
pnpm build            # Production build
pnpm start            # Run production build

# Quality
pnpm lint             # Run ESLint
pnpm typecheck        # TypeScript check
pnpm format           # Format with Prettier
pnpm test             # Run tests
pnpm test:e2e         # Run E2E tests
```

### Join the Community

Get help and connect with others:

- 💬
  **[GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions)** -
  Ask questions
- 🐛 **[Report Issues](https://github.com/ayushmorbar/ayx-folio/issues)** -
  Found a bug?
- ⭐ **[Star the repo](https://github.com/ayushmorbar/ayxfolio)** - Show your
  support!

---

## Additional Resources

### Documentation

- [Official Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [pnpm Documentation](https://pnpm.io/)

### Learning Resources

- [Next.js Learn Course](https://nextjs.org/learn) - Interactive tutorial
- [React Tutorial](https://react.dev/learn) - Official React guide
- [TypeScript for Beginners](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)

---

## Getting Help

Need assistance? Here's where to get help:

1. **Check the FAQ** - [FAQ.md](FAQ.md) - Common questions answered
2. **Search Issues** -
   [GitHub Issues](https://github.com/ayushmorbar/ayx-folio/issues) - Someone
   may have had the same problem
3. **Ask in Discussions** -
   [GitHub Discussions](https://github.com/ayushmorbar/ayx-folio/discussions) -
   Community support
4. **Report a Bug** -
   [New Issue](https://github.com/ayushmorbar/ayx-folio/issues/new) - If you
   found a bug

When asking for help, please include:

- What you're trying to do
- What you expected to happen
- What actually happened
- Your environment (OS, Node version, etc.)
- Steps to reproduce the issue

---

<div align="center">

**Happy building! 🎉**

If you find Ayxfolio useful, please consider giving it a ⭐ on
[GitHub](https://github.com/ayushmorbar/ayxfolio)!

</div>
