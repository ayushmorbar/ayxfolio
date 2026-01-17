# UI Components

Ayxfolio provides a rich library of reusable components.

## Available Components

### Badge

```tsx
import { Badge } from '@/components/ui';

<Badge variant="primary">Featured</Badge>
<Badge variant="success" size="sm">Published</Badge>
<Badge variant="outline">Draft</Badge>
```

**Variants**: `primary`, `success`, `warning`, `outline`, `default`  
**Sizes**: `sm`, `md`, `lg`

---

### Button

```tsx
import { Button } from '@/components/ui';

<Button variant="primary">Submit</Button>
<Button variant="outline" size="sm">Cancel</Button>
<Button variant="ghost">Learn More</Button>
```

**Variants**: `primary`, `outline`, `ghost`, `default`  
**Sizes**: `sm`, `md`, `lg`

---

### Card

```tsx
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui';

<Card variant="elevated" interactive>
  <CardHeader>
    <h2>Card Title</h2>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Variants**: `default`, `elevated`, `outline`, `filled`

---

### Modal

```tsx
import { Modal, ModalFooter, Button } from '@/components/ui';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md"
>
  <p>Modal content</p>
  <ModalFooter>
    <Button variant="outline" onClick={() => setIsOpen(false)}>
      Cancel
    </Button>
    <Button variant="primary" onClick={handleConfirm}>
      Confirm
    </Button>
  </ModalFooter>
</Modal>
```

**Sizes**: `sm`, `md`, `lg`, `xl`

---

### Loading States

```tsx
import { Skeleton, SkeletonGroup, LoadingSpinner, LoadingWithText } from '@/components/ui';

// Skeleton loaders
<Skeleton variant="text" width="200px" />
<Skeleton variant="circle" width="40px" height="40px" />
<SkeletonGroup count={3} />

// Spinners
<LoadingSpinner size="md" />
<LoadingWithText text="Loading..." />
```

---

### Timeline

```tsx
import { Timeline, type TimelineEvent } from '@/components/shared';

const events: TimelineEvent[] = [
  {
    id: '1',
    title: 'Ph.D. in Computer Science',
    subtitle: 'MIT',
    date: '2020 - Present',
    type: 'education',
  },
  // ... more events
];

<Timeline events={events} />
```

**Event Types**: `education`, `work`, `award`, `publication`, `project`, `milestone`

---

## Importing Components

```tsx
// UI Components
import { Badge, Button, Card, Modal, Skeleton, LoadingSpinner } from '@/components/ui';

// Shared Components
import { Timeline, Giscus, CopyCode, ImageZoom } from '@/components/shared';
```

## Creating Custom Components

Follow the existing patterns in `components/ui/` or `components/shared/`:

```tsx
// components/ui/CustomComponent.tsx
import { cn } from '@/lib/utils/cn';

interface CustomComponentProps {
  children: React.ReactNode;
  className?: string;
}

export function CustomComponent({ children, className }: CustomComponentProps) {
  return (
    <div className={cn('base-styles', className)}>
      {children}
    </div>
  );
}
```

Then export from the barrel file:

```tsx
// components/ui/index.ts
export { CustomComponent } from './CustomComponent';
```
