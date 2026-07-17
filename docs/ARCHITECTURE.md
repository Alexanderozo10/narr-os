# NARR OS Architecture Guide

## Overview

NARR OS is built on modern web technologies with a focus on scalability, maintainability, and performance. This guide explains the architectural decisions and patterns used throughout the project.

## Technology Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5.3 (strict mode)
- **Styling**: Tailwind CSS 3.3
- **State Management**: Zustand 4.4
- **UI Components**: shadcn/ui (built on Radix UI)
- **Animations**: Framer Motion
- **HTTP Client**: Axios + SWR

### Backend
- **Database**: PostgreSQL via Supabase
- **Authentication**: Supabase Auth with Google OAuth
- **Serverless Functions**: Supabase Edge Functions
- **Real-time**: Supabase Realtime
- **Storage**: Supabase Storage

### Mobile
- **Framework**: Capacitor
- **Target Platforms**: iOS 14+, Android 6+

## Architecture Pattern: Clean Architecture

NARR OS follows Clean Architecture principles with clear separation of concerns:

```
┌─────────────────────────────────────┐
│     Presentation (React/Next)       │  User Interface
├─────────────────────────────────────┤
│    Application (Hooks/Services)     │  Business Logic
├─────────────────────────────────────┤
│      Domain (Types/Entities)        │  Core Business Rules
├─────────────────────────────────────┤
│   Infrastructure (Supabase/API)     │  External Services
└─────────────────────────────────────┘
```

### Layers Explained

#### Presentation Layer (`src/app`, `src/components`)
- React components and Next.js pages
- User interface and interactions
- Manages UI state (forms, modals, etc.)
- No business logic

#### Application Layer (`src/hooks`, `src/services`)
- Custom hooks for logic reuse
- Service classes for business operations
- Validation and transformation
- Orchestration of data flow

#### Domain Layer (`src/types`)
- Type definitions and interfaces
- Business entity definitions
- Domain-specific constants
- No framework dependencies

#### Infrastructure Layer (`src/lib`)
- Database client configuration
- API client setup
- Third-party integrations
- Environment configuration

## State Management Strategy

### Global State (Zustand)
Used for application-wide state that multiple components need:

```typescript
// Example: Auth Store
- user
- isAuthenticated
- isLoading
- error

// Example: Tasks Store
- tasks
- filters
- sortBy
- selectedTask
```

### Local State (React State)
Used for component-specific state:

```typescript
- Form inputs
- Modal open/closed
- Dropdown selection
- UI toggles
```

### Server State (SWR)
Used for data fetching and caching:

```typescript
- API responses
- Database queries
- Real-time subscriptions
```

## Component Architecture

### Component Types

#### Page Components
- Located in `src/app/`
- Represent full pages/routes
- Can use Server Components
- Handle initial data loading

#### Feature Components
- Located in `src/components/[feature]/`
- Represent feature-specific UI
- Composed of UI components
- May use hooks and stores

#### UI Components
- Located in `src/components/`
- Reusable and generic
- No business logic
- Fully typed props

#### Layout Components
- Header, Sidebar, Footer
- Wrap page content
- Manage navigation
- Persist across routes

### Component Composition Pattern

```typescript
// ✅ Good: Composition
export function TaskList() {
  const tasks = useTaskStore();
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </CardContent>
    </Card>
  );
}

// ❌ Avoid: God Component
export function TaskList() {
  // ... 500 lines of mixed logic
}
```

## Data Flow

```
User Action
    ↓
Component (e.g., Button click)
    ↓
Hook (e.g., useAuth, useFetch)
    ↓
Service (Business logic)
    ↓
Store/Cache (Zustand, SWR)
    ↓
API/Database (Supabase)
    ↓
Response propagates back up
    ↓
Component re-renders
```

## Authentication Flow

```
1. User clicks "Sign in with Google"
   ↓
2. Supabase OAuth handler redirects to Google
   ↓
3. User authorizes in Google
   ↓
4. Google redirects back with code
   ↓
5. Supabase exchanges code for tokens
   ↓
6. User data stored in Supabase.auth.user
   ↓
7. Session persisted in localStorage
   ↓
8. Navigation to dashboard
```

## Database Schema Principles

### Naming Conventions
- Tables: snake_case, plural (users, tasks, habits)
- Columns: snake_case
- Primary keys: id (UUID)
- Foreign keys: table_id (references table_id)
- Timestamps: created_at, updated_at, deleted_at

### Row-Level Security (RLS)
All tables implement RLS policies:

```sql
-- Users can only read their own data
SELECT * FROM tasks WHERE user_id = auth.uid();

-- Users can only insert/update their own data
INSERT INTO tasks (...) 
WHERE user_id = auth.uid()
```

## Performance Optimization

### Frontend
- Code splitting per route
- Image optimization (Next.js Image)
- CSS-in-JS optimization (Tailwind)
- Component lazy loading

### Backend
- Database indexing on frequently queried columns
- Connection pooling
- Query optimization
- Caching responses

### Caching Strategy
- Browser cache (HTTP headers)
- SWR cache for API responses
- Zustand store for global state
- Supabase Realtime for live updates

## Security Considerations

### Authentication
- Google OAuth delegation (secure)
- JWT tokens with short expiration
- Secure cookie storage (HTTPOnly, Secure, SameSite)
- Automatic token refresh

### Data Protection
- HTTPS only
- Row-Level Security policies
- SQL injection prevention (prepared statements)
- XSS prevention (React escaping + CSP)
- CSRF protection (SameSite cookies)

### Secrets Management
- Environment variables for secrets
- `.env.local` excluded from git
- Secrets never logged or exposed to client

## Scalability Considerations

### Horizontal Scaling
- Stateless application (scales with replicas)
- Database connection pooling
- CDN for static assets

### Vertical Scaling
- Database indexing and optimization
- Query caching
- Lazy loading of large datasets
- Pagination for large lists

### Future Improvements
- API rate limiting
- Request batching (GraphQL)
- Database read replicas
- Redis caching layer
- Background job processing

## Testing Strategy

### Unit Tests
- Pure functions and utilities
- Hooks (in isolation)
- Business logic

### Integration Tests
- Component + hooks + services
- User interactions
- Data flow

### E2E Tests
- Full user workflows
- Page navigation
- API integration

## Deployment

### Development
- Local: `npm run dev`
- Environment: `.env.local`

### Staging
- Branch: `staging`
- URL: TBD
- Environment: `.env.staging`

### Production
- Branch: `main`
- Host: Vercel
- Database: Supabase (production)
- Environment: `.env.production`

## Related Documentation

- [Development Guide](./DEVELOPING.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Component Library](./COMPONENTS.md)

---

For questions about architecture decisions, open an issue with the "architecture" label.
