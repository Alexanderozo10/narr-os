# src/ Directory

## Purpose

The `src/` directory contains all application source code. It's organized by feature/layer for scalability and maintainability.

## Structure

### `app/`

Next.js App Router pages and layouts. Each segment becomes a route.

- `layout.tsx` - Root layout
- `page.tsx` - Home page
- `(auth)/` - Auth-related pages
- `(dashboard)/` - Dashboard pages

### `components/`

Reusable React components. Base UI components and feature-specific components.

- **Base UI**: Button, Card, Input, etc.
- **Layout**: Navbar, Sidebar, Header
- **Feature**: Task-specific, Finance-specific components

**Guideline**: Keep components focused and single-purpose. Extract sub-components when logic gets complex.

### `hooks/`

Custom React hooks for reusable logic.

- `useAuth.ts` - Authentication logic
- `useMediaQuery.ts` - Responsive design
- `useMounted.ts` - Client-side detection

**Guideline**: All hooks should be prefixed with `use`.

### `lib/`

Utilities and library configuration.

- `cn.ts` - Tailwind class utilities
- `supabase.ts` - Supabase client
- `env.ts` - Environment validation

**Guideline**: Keep libraries for configuration and core utilities only.

### `services/`

Business logic layer. API calls and data operations (future).

**Guideline**: Keep services pure and testable. Don't include UI logic.

### `store/`

Zustand global state management stores.

- `useAuthStore.ts` - Authentication state
- `useTaskStore.ts` - Tasks state (future)

**Guideline**: One store per domain. Use selective subscriptions for performance.

### `styles/`

Global CSS and styling configuration.

- `globals.css` - Global styles, Tailwind directives, custom utilities

**Guideline**: Use Tailwind utilities. Only add custom CSS for site-wide styles.

### `types/`

TypeScript type definitions and interfaces.

- `index.ts` - Barrel export of all types
- Domain-specific types (User, Task, Habit, etc.)

**Guideline**: Centralize types for consistency. Use interfaces for object contracts.

### `utils/`

Utility functions and helpers.

**Guideline**: Pure functions only. No side effects. No UI logic.

## Best Practices

1. **Keep It Organized**: Put files in appropriate directories
2. **Use Barrel Exports**: Create `index.ts` files for easy imports
3. **Documentation**: Add JSDoc comments to all exports
4. **Type Safety**: Use TypeScript strictly. Avoid `any`
5. **Single Responsibility**: Each file should have one purpose
6. **Reusability**: Extract common logic into utilities/hooks

## Import Examples

```typescript
// Components
import { Button, Card } from '@/components';

// Hooks
import { useAuth, useMediaQuery } from '@/hooks';

// Utilities
import { cn } from '@/lib/cn';

// Types
import type { IUser, ITask } from '@/types';

// Store
import { useAuthStore } from '@/store';
```

## File Size Guidelines

- Components: < 400 lines
- Hooks: < 200 lines
- Services: < 300 lines

Split larger files into smaller modules.

## Testing

Test files go alongside source files:

```
src/
├── components/
│   ├── Button.tsx
│   └── Button.test.tsx  ← Test file
└── hooks/
    ├── useAuth.ts
    └── useAuth.test.ts  ← Test file
```

## Contributing

When adding new files:

1. Place in correct directory
2. Add JSDoc comment at top
3. Export from barrel file (index.ts)
4. Add to this documentation
5. Add tests if applicable

---

Keep it clean. Keep it organized. Make it scale. 🚀
