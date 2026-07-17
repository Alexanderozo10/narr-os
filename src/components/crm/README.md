# CRM Components Documentation

Reusable React components for CRM module matching NARR OS design system.

## Component List

### KPICard
Key Performance Indicator card with gradient backgrounds and trend indicators.

**Props:**
```typescript
interface KPICardProps {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  format?: (value: number) => string;
}
```

**Usage:**
```typescript
<KPICard
  icon={<Users className="w-6 h-6" />}
  title="Total Clients"
  value={145}
  trend={{ value: 12, direction: 'up' }}
  color="primary"
/>
```

**Features:**
- Motion animations on load
- Color variants matching design system
- Optional trend indicator
- Custom value formatting

### SearchBar
Real-time search with debouncing.

**Props:**
```typescript
interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  debounce?: number; // milliseconds
}
```

**Usage:**
```typescript
<SearchBar
  onSearch={(query) => setSearchQuery(query)}
  placeholder="Search by name, email, company..."
  debounce={300}
/>
```

**Features:**
- Debounced search to reduce API calls
- Clear button when text entered
- Dark mode support
- Responsive design

### FilterBar
Advanced filtering with collapsible UI.

**Props:**
```typescript
interface FilterBarProps {
  onFilter: (filters: CRMFilters) => void;
  cities?: string[];
}
```

**Usage:**
```typescript
<FilterBar
  onFilter={(filters) => setFilters(filters)}
  cities={['New York', 'Los Angeles', 'Chicago']}
/>
```

**Features:**
- Filter by: Status, Priority, City
- Multi-select checkboxes
- Animated collapse/expand
- Filter count badge
- Clear all button

**Filters Available:**
- Status: prospect, contacted, meeting, proposal, negotiation, won, lost, etc.
- Priority: critical, high, medium, low
- City: dynamic from data

### KanbanPipeline
Drag-and-drop sales pipeline visualization.

**Props:**
```typescript
interface KanbanPipelineProps {
  clients: CRMClient[];
  onStatusChange?: (clientId: string, newStatus: ClientStatus) => void;
}
```

**Usage:**
```typescript
<KanbanPipeline
  clients={clients}
  onStatusChange={handleStatusChange}
/>
```

**Features:**
- 7 pipeline stages with emojis
- Drag-and-drop to change status
- Client count per stage
- Card count and value display
- Smooth animations
- Horizontal scrolling on mobile

**Stages:**
- 🟡 Prospect
- 🔵 Contacted
- 🟣 Meeting
- 🟠 Proposal
- 🟡 Negotiation
- ✅ Won
- 🔴 Lost

### ClientsTable
Sortable, paginated data table.

**Props:**
```typescript
interface ClientsTableProps {
  clients: CRMClient[];
  onView?: (client: CRMClient) => void;
  onEdit?: (client: CRMClient) => void;
  onDelete?: (clientId: string) => void;
  onAddFollowup?: (clientId: string) => void;
  onScheduleMeeting?: (clientId: string) => void;
}
```

**Usage:**
```typescript
<ClientsTable
  clients={clients}
  onView={handleViewClient}
  onEdit={handleEditClient}
  onDelete={handleDeleteClient}
  onAddFollowup={handleFollowup}
  onScheduleMeeting={handleMeeting}
/>
```

**Features:**
- Column sorting (Name, Created, Last Contact)
- Pagination (10 items per page)
- Hover effects and transitions
- Quick action buttons
- Status and priority badges with colors
- Formatted dates and currency
- Responsive design

**Columns:**
- Name
- Company
- Position
- Status (badge)
- Priority (badge)
- Last Contact (date)
- Value (formatted currency)
- Actions (5 buttons)

### OpportunitiesList
List view for sales opportunities.

**Props:**
```typescript
interface OpportunitiesListProps {
  opportunities: CRMOpportunity[];
  onView?: (opportunity: CRMOpportunity) => void;
  onEdit?: (opportunity: CRMOpportunity) => void;
  onDelete?: (opportunityId: string) => void;
}
```

**Usage:**
```typescript
<OpportunitiesList
  opportunities={opportunities}
  onView={handleView}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
```

**Features:**
- Card layout with gradients
- Display: value, probability, weighted value
- Probability color coding
- Product/service tags
- Close date display
- Action buttons

### Statistics
Dashboard with analytics and charts.

**Props:**
```typescript
interface StatisticsProps {
  stats?: CRMStats;
  pipelineStats?: CRMPipelineStats;
  isLoading?: boolean;
}
```

**Usage:**
```typescript
<Statistics
  stats={stats}
  pipelineStats={pipelineStats}
  isLoading={loading}
/>
```

**Features:**
- Key metrics grid (conversion rate, closed sales, etc.)
- Clients by city bar chart
- Pipeline stage breakdown
- Animated progress bars
- Loading skeleton state

**Displays:**
- Conversion Rate %
- Closed Sales count
- Active Opportunities
- Expected Revenue
- Clients by city (top 5)
- Pipeline counts by stage

## Design System Integration

All components inherit:
- **Colors**: Primary, success, warning, error, info
- **Typography**: Consistent font sizes and weights
- **Spacing**: 4px grid system
- **Shadows**: Material-like elevation
- **Animations**: Framer Motion with consistent timing
- **Dark Mode**: Full support with Tailwind class strategy

## Styling Pattern

```typescript
// Example gradient backgrounds
const colorClasses = {
  primary: 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
  success: 'from-emerald-500/10 to-emerald-600/10 border-emerald-500/20',
  // ...
};

// Example badge colors
const statusColors = {
  prospect: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200',
  won: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-200',
  // ...
};
```

## Animation Standards

All components use these Framer Motion variants:

```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};
```

## Accessibility

- Semantic HTML (buttons, links, tables)
- ARIA labels on icons
- Keyboard navigation support
- Color contrast ratios meet WCAG AA
- Focus states for interactive elements

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

Components use Tailwind's `sm:`, `md:`, `lg:` prefixes for responsive design.

## Performance Considerations

- Components use `React.memo` where appropriate
- Animations use GPU acceleration with `transform`
- Event handlers use `useCallback` to prevent re-renders
- Heavy lists use pagination to limit DOM nodes

## Integration Example

```typescript
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { KPICard } from '@/components/crm/KPICard';
import { SearchBar } from '@/components/crm/SearchBar';
import { FilterBar } from '@/components/crm/FilterBar';
import { ClientsTable } from '@/components/crm/ClientsTable';
import { statsService } from '@/services/crm/statsService';
import { clientsService } from '@/services/crm/clientsService';

export function CRMDashboard() {
  const [clients, setClients] = useState([]);
  const [stats, setStats] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([
      clientsService.getAllClients(),
      statsService.getCRMStats(),
    ]).then(([c, s]) => {
      setClients(c);
      setStats(s);
    });
  }, []);

  return (
    <motion.div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <KPICard icon={<Users />} title="Total Clients" value={stats?.total_clients} />
      </div>
      
      <SearchBar onSearch={setSearchQuery} />
      <FilterBar onFilter={console.log} />
      <ClientsTable clients={clients} />
    </motion.div>
  );
}
```
