# Content Guide

This guide covers creating and managing content in Ayxfolio.

## Blog Posts

### Creating a Post

Create a file in `content/_posts/` with format `YYYY-MM-DD-title.md`:

````markdown
---
title: My First Post
date: 2024-01-15
description: A short description
tags: [tutorial, nextjs]
categories: [tech]
author: Your Name
giscus_comments: true
featured: true
---

Your content here...

## Subheading

More content with **bold** and _italic_ text.

### Code Example

```javascript
console.log('Hello, World!');
```
````

````

### Frontmatter Options

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Post title (required) |
| `date` | string | YYYY-MM-DD format (required) |
| `description` | string | Short description |
| `tags` | array | Tag list |
| `categories` | array | Category list |
| `author` | string | Author name |
| `featured` | boolean | Show on homepage |
| `giscus_comments` | boolean | Enable comments |
| `related_posts` | boolean | Show related posts |
| `redirect` | string | Redirect URL |

---

## Publications

### BibTeX Format

Edit `content/_bibliography/papers.bib`:

```bibtex
@article{key2024,
  author = {Your Name and Co-Author},
  title = {Paper Title},
  journal = {Journal Name},
  year = {2024},
  volume = {1},
  pages = {1-10},
  doi = {10.1234/example},
  url = {https://example.com/paper},
  pdf = {/pdf/paper.pdf},
  selected = {true},
  preview = {pub_preview.png},
  abstract = {Paper abstract...}
}
````

### Special Fields

| Field      | Description       |
| ---------- | ----------------- |
| `selected` | Show on homepage  |
| `preview`  | Thumbnail image   |
| `pdf`      | Link to PDF       |
| `code`     | Link to code      |
| `slides`   | Link to slides    |
| `video`    | YouTube embed     |
| `poster`   | Conference poster |

---

## Projects

### Creating a Project

Create `content/_projects/my-project.md`:

```markdown
---
title: Project Name
description: Short description
img: /img/projects/project.jpg
category: research
importance: 1
github: username/repo
---

Project details...
```

### Options

| Field         | Description                |
| ------------- | -------------------------- |
| `title`       | Project title              |
| `description` | Short description          |
| `img`         | Featured image             |
| `category`    | Group projects             |
| `importance`  | Sort order (lower = first) |
| `github`      | GitHub repo link           |
| `redirect`    | External link              |

---

## CV

### YAML Format

Edit `content/_data/cv.yml`:

```yaml
- title: Education
  type: time_table
  contents:
    - title: PhD in Computer Science
      institution: University Name
      year: 2020-2024
      description:
        - Dissertation on topic X
        - Advisor: Prof. Name

- title: Skills
  type: list
  contents:
    - Python, TypeScript, React
    - Machine Learning, NLP

- title: Awards
  type: nested_list
  contents:
    - title: Award Name
      items:
        - Description
        - Year: 2023
```

### Section Types

| Type          | Description                       |
| ------------- | --------------------------------- |
| `time_table`  | Timeline format (education, work) |
| `list`        | Simple bullet list                |
| `nested_list` | Nested items with titles          |
| `map`         | Key-value pairs                   |

---

## News

### Creating News

Create `content/_news/announcement.md`:

```markdown
---
date: 2024-01-15
inline: true
---

Brief announcement text.
```

Set `inline: true` for short announcements, `false` for links to full pages.

---

## Images

### Adding Images

Place images in `public/img/` and reference them:

```markdown
![Alt text](/img/my-image.jpg)
```

### Profile Picture

Replace `public/img/prof_pic.jpg` with your photo.

### Publication Previews

Add thumbnails to `public/img/publication_preview/`.
