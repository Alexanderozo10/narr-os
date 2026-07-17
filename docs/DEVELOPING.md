# Development Guide

## Getting Started

### Prerequisites

- Node.js 18.17 or higher
- npm 8+ or yarn
- VS Code (recommended) with extensions:
  - ESLint
  - Prettier
  - TypeScript Vue Plugin
  - Tailwind CSS IntelliSense

### Setup

```bash
# Install dependencies
npm install

# Setup pre-commit hooks
npm run prepare

# Create environment file
cp .env.local.example .env.local

# Start dev server
npm run dev
```

## Project Architecture

### Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.3 (strict mode)
- **Styling**: Tailwind CSS 3.3
- **State Management**: Zustand 4.4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Backend**: Supabase
- **Authentication**: Google OAuth 2.0
- **Mobile**: Capacitor

### Directory Structure Explanation

```
src/
├── app/              # Next.js App Router - route segments and layouts
├── components/       # Reusable React components
├── hooks/            # Custom React hooks (useAuth, useMediaQuery, etc.)
├── lib/              # Utilities (supabase client, env validation, cn utility)
├── services/         # Business logic, API calls (future)
├── store/            # Zustand state management stores
├── styles/           # Global CSS and Tailwind configuration
├── types/            # TypeScript type definitions and interfaces
└── utils/            # Helper functions and utilities

public/              # Static assets (images, fonts, etc.)
docs/                # Documentation
```

## Code Conventions

### Naming Conventions

```typescript
// Components: PascalCase
export function UserCard() { }

// Hooks: camelCase with 'use' prefix
export function useAuth() { }

// Variables/Functions: camelCase
const userName = 'John';
function getUserById(id: string) { }

// Constants: UPPER_SNAKE_CASE
const MAX_RETRIES = 3;
const API_TIMEOUT = 30000;

// Types/Interfaces: PascalCase (interfaces with I prefix)
interface IUser { }
type UserRole = 'admin' | 'user';
enum TaskStatus { }
```

### File Structure

Each file should start with JSDoc comment explaining its purpose:

```typescript
/**
 * @file Button.tsx
 * @description Reusable button component with multiple variants.
 * Supports different sizes and styles for various use cases.
 */
```

### Import Organization

```typescript
// 1. React imports
import { useState, useCallback } from 'react';
import type { ReactNode } from 'react';

// 2. Next imports
import { useRouter } from 'next/navigation';

// 3. External library imports
import { supabase } from '@supabase/supabase-js';

// 4. Relative imports (with absolute path aliases)
import { cn } from '@/lib/cn';
import { useAuth } from '@/hooks';

// 5. Type imports
import type { IUser } from '@/types';
```

### TypeScript Usage

Always use strict TypeScript:

```typescript
// ✅ Good - explicit types
function getUserName(user: IUser): string {
  return user.display_name || user.email;
}

// ❌ Bad - implicit any
function getUserName(user: any) {
  return user.name;
}
```

## Component Development

### Creating a New Component

1. Create component file in `src/components/`
2. Start with JSDoc comment
3. Define interfaces for props
4. Export component with forwardRef if needed
5. Add to barrel export in `components/index.ts`

Example:

```typescript
/**
 * @file Input.tsx
 * @description Input field component with validation support.
 */

import * as React from 'react';
import { cn } from '@/lib/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, label, ...props }, ref) => (
    <div>
      {label && <label className="text-sm font-medium">{label}</label>}
      <input
        ref={ref}
        className={cn(
          'flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm',
          error && 'border-destructive',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  )
);

Input.displayName = 'Input';

export { Input };
```

## State Management

### Using Zustand

Store locations: `src/store/`

```typescript
// Create store
export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
}));

// Use in component
export function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);

  return <div>{/* ... */}</div>;
}
```

## Styling Guidelines

### Tailwind CSS

- Use utility classes for styling
- Avoid inline styles
- Keep component-specific styles in the component file
- Global styles in `src/styles/globals.css`

```typescript
// ✅ Good
<button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90" />

// ❌ Bad
<button style={{ padding: '8px 16px', backgroundColor: '#0ea5e9' }} />
```

### Dark Mode

Dark mode is configured with next-themes. Add `className` attribute to html element:

```typescript
// In layout.tsx
<html className={isDark ? 'dark' : ''}>
```

Tailwind automatically handles dark mode class:

```typescript
// Styles adapt to dark mode
<div className="bg-white dark:bg-slate-950" />
```

## Testing

### Running Tests

```bash
npm run test              # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Writing Tests

Tests should be in same directory as component:

```
src/
├── components/
│   ├── Button.tsx
│   └── Button.test.tsx
```

Example test:

```typescript
/**
 * @file Button.test.tsx
 * @description Tests for Button component
 */

import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    screen.getByText('Click me').click();
    expect(onClick).toHaveBeenCalled();
  });
});
```

## Performance Optimization

### Code Splitting

Use dynamic imports for large components:

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <LoadingSpinner />,
});
```

### Image Optimization

Always use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/avatar.jpg"
  alt="User avatar"
  width={40}
  height={40}
  priority={false}
/>
```

## Debugging

### VS Code Debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug full stack",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/.bin/next",
      "args": ["dev"],
      "console": "integratedTerminal"
    }
  ]
}
```

### Browser DevTools

- React DevTools extension
- Network tab for API debugging
- Console for errors

## Common Tasks

### Adding a New Feature

1. Create feature branch: `git checkout -b feature/my-feature`
2. Create files/components needed
3. Implement functionality
4. Add tests
5. Format and lint: `npm run format && npm run lint:fix`
6. Commit with meaningful message
7. Push and create PR

### Updating Dependencies

```bash
npm outdated              # Check for updates
npm update                # Update to latest versions
npm audit                 # Check for vulnerabilities
npm audit fix             # Auto-fix vulnerabilities
```

## Troubleshooting

### Common Issues

**Issue**: Module not found error
**Solution**: Check import path and ensure file exists. Use absolute imports with `@/`.

**Issue**: Hydration mismatch
**Solution**: Use `useMounted()` hook to ensure client-side only rendering.

**Issue**: Tailwind classes not applying
**Solution**: Restart dev server. Check `tailwind.config.ts` includes correct paths.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
