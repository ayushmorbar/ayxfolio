# Theming

Customize colors, fonts, and dark mode.

## Brand Color

Edit `styles/tailwind.css`:

```css
@theme {
  /* Primary brand color */
  --color-orange-color: #f97316;
  
  /* You can also add custom colors */
  --color-brand-primary: #your-color;
  --color-brand-secondary: #your-color;
}
```

## Dark Mode

Ayxfolio supports three theme modes:
- **Light** - Light background
- **Dark** - Dark background  
- **System** - Follow OS preference

### Setting Default Theme

Edit `lib/config/site.ts`:

```typescript
export const siteConfig = {
  // ...
  defaultTheme: 'system', // 'light' | 'dark' | 'system'
};
```

### Customizing Dark Mode Colors

Use Tailwind's dark mode utilities:

```css
.my-element {
  @apply bg-white dark:bg-gray-900;
  @apply text-gray-900 dark:text-gray-100;
}
```

---

## Typography

### Changing Fonts

Edit `app/(site)/layout.tsx`:

```typescript
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
```

### Available Font Variables

```css
--font-roboto: 'Roboto', sans-serif;
--font-sans: system-ui, -apple-system, sans-serif;
```

---

## Spacing & Layout

### Container Width

```css
.container {
  max-width: 1200px; /* Adjust as needed */
}
```

### Page Max Width

Most pages use `max-w-5xl` (64rem). Customize per-page:

```tsx
<div className="container mx-auto px-4 max-w-4xl">
  {/* Narrower content */}
</div>
```

---

## Component Styling

### Cards

```css
/* Override card styles */
.card-custom {
  @apply bg-gradient-to-r from-blue-500 to-purple-500;
}
```

### Buttons

```css
/* Custom button variant */
.btn-brand {
  @apply bg-brand-primary text-white hover:bg-brand-secondary;
}
```

---

## Icons

Ayxfolio includes three icon libraries:

### Tabler Icons

```html
<i class="ti ti-home"></i>
<i class="ti ti-search"></i>
```

### Font Awesome

```html
<i class="fa-solid fa-star"></i>
<i class="fab fa-github"></i>
```

### Academicons

```html
<i class="ai ai-google-scholar"></i>
<i class="ai ai-orcid"></i>
```

---

## CSS Custom Properties

Available in `styles/tailwind.css`:

```css
:root {
  --color-orange-color: #f97316;
  --font-roboto: 'Roboto', sans-serif;
}

.dark {
  /* Dark mode overrides */
}
```

---

## Best Practices

1. **Use CSS variables** for colors you want to change globally
2. **Use Tailwind utilities** for component-specific styling
3. **Keep dark mode in mind** when customizing
4. **Test on mobile** after styling changes
5. **Use the `cn()` utility** for conditional classes

```typescript
import { cn } from '@/lib/utils/cn';

<div className={cn('base-class', isActive && 'active-class')} />
```
