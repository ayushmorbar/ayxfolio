# Content Guide

Add and manage your portfolio content.

## Content Structure

```
content/
├── _bibliography/     # BibTeX publications
│   └── papers.bib
├── _posts/           # Blog posts (markdown)
│   └── 2024-01-01-my-post.md
├── _projects/        # Projects (markdown)
│   └── 1_project.md
├── _data/           # Structured data
│   ├── cv.yml
│   ├── news.yml
│   └── coauthors.yml
└── pages/           # Static pages
```

---

## Blog Posts

Create a new file in `content/_posts/`:

```markdown
---
title: My First Post
date: 2024-01-15
description: A brief description
categories: [tutorials, web-dev]
tags: [nextjs, react]
featured: true
image: /assets/img/posts/my-post.jpg
---

Your content here using **Markdown** or MDX.
```

### Frontmatter Fields

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Post title (required) |
| `date` | string | Publication date (required) |
| `description` | string | SEO description |
| `categories` | array | Category slugs |
| `tags` | array | Tag slugs |
| `featured` | boolean | Show on homepage |
| `image` | string | Featured image path |
| `toc` | boolean | Show table of contents |
| `comments` | boolean | Enable comments |

---

## Publications

Add BibTeX entries to `content/_bibliography/papers.bib`:

```bibtex
@article{smith2024example,
  title = {Example Paper Title},
  author = {Smith, John and Doe, Jane},
  journal = {Journal of Examples},
  year = {2024},
  volume = {1},
  pages = {1--10},
  doi = {10.1234/example},
  abstract = {Paper abstract here},
  selected = {true},
  preview = {paper-preview.gif}
}
```

### Special Fields

- `selected = {true}` - Show on homepage
- `preview` - Image/GIF for publication card
- `pdf` - Link to PDF file
- `code` - Link to code repository
- `website` - Link to project website

---

## Projects

Create a new file in `content/_projects/`:

```markdown
---
title: My Project
description: Project description
image: /assets/img/projects/project.jpg
importance: 1
category: research
---

Detailed project description and documentation.
```

---

## CV/Resume

Edit `content/_data/cv.yml`:

```yaml
- title: Education
  type: time_table
  contents:
    - title: Ph.D.
      institution: MIT
      year: 2020-2024
      description:
        - Research focus area
        - Advisor name

- title: Experience
  type: time_table
  contents:
    - title: Software Engineer
      institution: Google
      year: 2024-Present
```

---

## News

Edit `content/_data/news.yml`:

```yaml
- date: 2024-01-15
  headline: "Exciting news about my research!"
  inline: false

- date: 2024-01-01
  headline: "Short inline announcement"
  inline: true
```

---

## Images & Media

Place images in `public/assets/img/`:

```
public/assets/img/
├── prof_pic.jpg      # Profile picture
├── posts/            # Blog post images
├── projects/         # Project images
└── publications/     # Publication previews
```

### Supported Formats
- Images: `.jpg`, `.png`, `.gif`, `.webp`, `.svg`
- Videos: `.mp4`, `.webm`
- PDFs: `.pdf`

---

## Advanced: MDX Components

```mdx
import { Card } from '@/components/ui';

<Card variant="elevated">
  Custom component in your content!
</Card>
```
