# Contributing to Boynton Command Interface

Thank you for your interest in contributing to the Boynton Holdings Command Network Interface.

---

## Code of Conduct

This project adheres to professional standards of conduct:

- Be respectful and constructive in all interactions
- Focus on what is best for the project and organization
- Show empathy towards other contributors
- Accept constructive criticism gracefully

---

## Development Workflow

### 1. Set Up Development Environment

Follow the instructions in [SETUP.md](./SETUP.md) to configure your local environment.

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `perf/` - Performance improvements

### 3. Make Your Changes

- Write clean, maintainable code
- Follow existing code style and patterns
- Add comments for complex logic
- Keep commits atomic and focused

### 4. Test Your Changes

```bash
# Run linter
npm run lint

# Build to check for errors
npm run build

# Test locally
npm run dev
```

Test checklist:
- [ ] All animations work smoothly
- [ ] Responsive design is maintained
- [ ] No console errors or warnings
- [ ] Forms submit successfully
- [ ] Changes work in Chrome, Firefox, and Safari

### 5. Commit Your Changes

Follow conventional commit format:

```bash
git commit -m "feat: add new orbital animation effect"
git commit -m "fix: resolve form validation issue"
git commit -m "docs: update README with new instructions"
```

Commit types:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation change
- `style:` - Code style/formatting
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 6. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear description of changes
- Screenshots/videos if UI changes
- Reference to related issues
- Test results

---

## Code Style Guidelines

### TypeScript

```typescript
// Use explicit types
const handleSubmit = async (data: FormData): Promise<void> => {
  // Implementation
}

// Use interfaces for props
interface ComponentProps {
  title: string
  isActive: boolean
}
```

### React Components

```typescript
// Functional components with TypeScript
export default function ComponentName({ prop1, prop2 }: ComponentProps) {
  // Component logic
  return (
    // JSX
  )
}
```

### Naming Conventions

- **Components:** PascalCase (`CommandBar.tsx`)
- **Functions:** camelCase (`handleSubmit`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_RETRIES`)
- **CSS Classes:** kebab-case or Tailwind utilities

### Animation Guidelines

```typescript
// Keep animations under 400ms
transition={{ duration: 0.3 }}

// Use consistent easing
transition={{ ease: 'easeInOut' }}

// Optimize for 60fps
// Animate transform and opacity, avoid animating layout properties
```

---

## Component Structure

```typescript
'use client' // If using client-side hooks

import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * ComponentName
 * Brief description of what this component does
 * Key features or functionality
 */
export default function ComponentName() {
  // 1. State and hooks
  const [state, setState] = useState()

  // 2. Event handlers
  const handleAction = () => {
    // Implementation
  }

  // 3. Effects
  useEffect(() => {
    // Implementation
  }, [])

  // 4. Render
  return (
    <section className="section-container">
      {/* Component JSX */}
    </section>
  )
}
```

---

## Adding New Features

### New Section

1. Create component in `components/` directory
2. Add to `app/page.tsx`
3. Update navigation in `CommandBar.tsx`
4. Add section ID for smooth scroll
5. Document in README

### New Animation

1. Define in component or add to `tailwind.config.js`
2. Keep performance in mind (60fps target)
3. Test on lower-end devices
4. Add motion reduce respect:

```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
```

### New Database Table

1. Create migration SQL in `supabase/migrations/`
2. Update TypeScript types in `lib/supabaseClient.ts`
3. Add RLS policies
4. Document in SETUP.md

---

## Performance Guidelines

### Optimization Checklist

- [ ] Use Next.js Image component for images
- [ ] Lazy load heavy components
- [ ] Memoize expensive calculations
- [ ] Debounce rapid event handlers
- [ ] Use CSS transforms for animations
- [ ] Minimize bundle size

### Code Splitting

```typescript
// Lazy load heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Loader />,
})
```

---

## Testing

### Manual Testing

Before submitting PR:

1. **Desktop browsers:**
   - Chrome (latest)
   - Firefox (latest)
   - Safari (latest)
   - Edge (latest)

2. **Mobile devices:**
   - iOS Safari
   - Chrome Android

3. **Screen sizes:**
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1920px
   - Ultra-wide: 2560px

### Lighthouse Audit

```bash
npm run build
npm run start

# In Chrome DevTools:
# Lighthouse → Generate report
# Target scores: 90+ all categories
```

---

## Documentation

When adding features, update:

- [ ] README.md - Overview and quick start
- [ ] SETUP.md - Development setup steps
- [ ] DEPLOYMENT.md - Deployment procedures
- [ ] Component JSDoc comments
- [ ] Inline code comments for complex logic

---

## Questions?

- Review existing code for patterns
- Check [Next.js docs](https://nextjs.org/docs)
- Check [Framer Motion docs](https://www.framer.com/motion/)
- Check [Tailwind docs](https://tailwindcss.com/docs)

---

## Review Process

Pull requests will be reviewed for:

1. **Code quality** - Clean, maintainable, follows guidelines
2. **Functionality** - Works as intended, no bugs
3. **Performance** - Maintains 60fps, no slowdowns
4. **Design** - Matches tactical luxury aesthetic
5. **Testing** - Properly tested across browsers
6. **Documentation** - Changes are documented

---

Thank you for contributing to Boynton Holdings!

*— Boynton Holdings Engineering Team*





