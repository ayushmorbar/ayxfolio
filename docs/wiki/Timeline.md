# Timeline

The interactive timeline showcases your career journey.

## Overview

The Timeline page (`/timeline`) displays your milestones in a visually engaging, filterable format. This is a unique feature that differentiates Ayxfolio from other portfolio templates.

## Features

- **Filterable by type** - Education, Work, Awards, Publications, Projects, Milestones
- **Alternating layout** - Left/right cards on desktop
- **Responsive** - Stacked layout on mobile
- **Color-coded** - Each type has a distinct color
- **Interactive** - Hover effects and clickable links

## Adding Events

Edit `app/(site)/timeline/page.tsx`:

```typescript
const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'Ph.D. in Computer Science',
    subtitle: 'MIT',
    date: '2020 - 2024',
    description: 'Research on machine learning and AI systems.',
    type: 'education',
  },
  {
    id: '2',
    title: 'Software Engineer',
    subtitle: 'Google',
    date: '2024 - Present',
    description: 'Working on search infrastructure.',
    type: 'work',
    link: 'https://google.com',
  },
  // Add more events...
];
```

## Event Types

| Type | Icon | Color | Use For |
|------|------|-------|---------|
| `education` | 🎓 | Blue | Degrees, courses, certifications |
| `work` | 💼 | Green | Jobs, internships, positions |
| `award` | 🏆 | Yellow | Honors, grants, recognition |
| `publication` | 📄 | Purple | Papers, articles, books |
| `project` | 💻 | Orange | Software, research projects |
| `milestone` | ⭐ | Pink | Personal achievements |

## TimelineEvent Interface

```typescript
interface TimelineEvent {
  id: string;           // Unique identifier
  title: string;        // Event title
  subtitle?: string;    // Organization/location
  date: string;         // Date or date range
  description?: string; // Brief description
  type: 'education' | 'work' | 'award' | 'publication' | 'project' | 'milestone';
  icon?: string;        // Custom icon class (optional)
  link?: string;        // External link (optional)
}
```

## Using Timeline Component Elsewhere

```tsx
import { Timeline, type TimelineEvent } from '@/components/shared';

const events: TimelineEvent[] = [/* your events */];

<Timeline events={events} className="my-custom-class" />
```

## Customizing Colors

Edit `components/shared/Timeline.tsx`:

```typescript
const typeConfig = {
  education: {
    icon: 'ti ti-school',
    color: 'bg-blue-500',  // Change this
    label: 'Education',
  },
  // ... other types
};
```

## Tips

1. **Order chronologically** - Newest events first
2. **Keep descriptions brief** - 1-2 sentences
3. **Use links** - Connect to projects, papers, etc.
4. **Balance types** - Show variety in your journey
5. **Update regularly** - Keep it current
