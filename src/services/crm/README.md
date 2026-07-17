# CRM Services Documentation

API layer for CRM operations with Supabase integration.

## Overview

The CRM services provide CRUD operations and business logic for:
- Client management (`clientsService`)
- Sales opportunities (`opportunitiesService`)
- Follow-up activities (`followupsService`)
- Statistics and analytics (`statsService`)

All services use Supabase as the backend database with full TypeScript support.

## Files

- **`clientsService.ts`** - Client CRUD operations
- **`opportunitiesService.ts`** - Sales opportunity management
- **`followupsService.ts`** - Activity and followup tracking
- **`statsService.ts`** - Analytics and reporting

## clientsService

Complete CRUD for managing clients with filters.

### Key Methods

```typescript
// Get all clients
await clientsService.getAllClients()

// Get single client
await clientsService.getClientById('client-123')

// Filter by status
await clientsService.getClientsByStatus(ClientStatus.PROSPECT)

// Search clients
await clientsService.searchClients('John')

// Create client
await clientsService.createClient({
  user_id: 'user-123',
  name: 'John Doe',
  company: 'Acme Corp',
  status: ClientStatus.PROSPECT,
  priority: ClientPriority.HIGH,
  estimated_value: 50000,
  closure_probability: 60,
})

// Update client
await clientsService.updateClient('client-123', {
  status: ClientStatus.CONTACTED,
  last_contact: new Date().toISOString(),
})

// Delete (soft delete)
await clientsService.deleteClient('client-123')

// Filter by priority
await clientsService.getClientsByPriority(ClientPriority.CRITICAL)

// Filter by city
await clientsService.getClientsByCity('New York')
```

## opportunitiesService

Sales opportunities with automatic value calculations.

### Key Methods

```typescript
// Get all opportunities
await opportunitiesService.getAllOpportunities()

// Get by client
await opportunitiesService.getOpportunitiesByClientId('client-123')

// Get by status
await opportunitiesService.getOpportunitiesByStatus(OpportunityStatus.PROPOSAL)

// Create opportunity
// Note: weighted_value = value * (probability / 100)
await opportunitiesService.createOpportunity({
  user_id: 'user-123',
  client_id: 'client-456',
  name: 'Enterprise License',
  value: 50000,
  probability: 75,
  status: OpportunityStatus.PROPOSAL,
})

// Update opportunity (auto-recalculates weighted_value)
await opportunitiesService.updateOpportunity('opp-123', {
  probability: 85,
})

// Get active opportunities (non-closed)
await opportunitiesService.getActiveOpportunities()

// Calculate totals
const total = await opportunitiesService.getTotalValue()
const weighted = await opportunitiesService.getWeightedValue()
```

## followupsService

Track activities and followups.

### Key Methods

```typescript
// Get all followups
await followupsService.getAllFollowups()

// Get for client
await followupsService.getFollowupsByClientId('client-123')

// Get pending (incomplete)
await followupsService.getPendingFollowups()

// Get upcoming (next 7 days)
await followupsService.getUpcomingFollowups(7)

// Create followup
await followupsService.createFollowup({
  user_id: 'user-123',
  client_id: 'client-456',
  type: FollowupType.CALL,
  title: 'Initial consultation',
  scheduled_date: new Date().toISOString(),
  completed: false,
})

// Mark as completed
await followupsService.completeFollowup('followup-123')

// Count pending
const count = await followupsService.countPendingFollowups()
```

## statsService

Analytics and business intelligence.

### Key Methods

```typescript
// Comprehensive CRM statistics
const stats = await statsService.getCRMStats()
// Returns: {
//   total_clients, active_clients, prospects,
//   pending_followups, closed_sales, active_opportunities,
//   expected_revenue, conversion_rate,
//   clients_by_city, clients_by_status
// }

// Pipeline stage counts
const pipeline = await statsService.getPipelineStats()

// Monthly client acquisition
const byMonth = await statsService.getClientsByMonth(12)

// Conversion funnel analysis
const funnel = await statsService.getConversionFunnel()

// Key performance indicators
const kpis = await statsService.getKeyMetrics()
```

## Usage in Components

```typescript
'use client';

import { useEffect, useState } from 'react';
import { clientsService } from '@/services/crm/clientsService';
import { CRMClient } from '@/types/crm';

export function MyComponent() {
  const [clients, setClients] = useState<CRMClient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await clientsService.getAllClients();
        setClients(data);
      } catch (error) {
        console.error('Error loading clients:', error);
      } finally {
        setLoading(false);
      }
    };

    loadClients();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {clients.map(client => (
        <div key={client.id}>{client.name}</div>
      ))}
    </div>
  );
}
```

## Database Schema Requirements

Services expect these Supabase tables:

**crm_clients**
- id (UUID, PK)
- user_id (UUID, FK to auth.users)
- name, email, phone, company, position, status, priority
- estimated_value, closure_probability, origin, city, address
- website, linkedin, instagram, facebook, notes
- last_contact, next_followup, tags
- created_at, updated_at, deleted_at

**crm_opportunities**
- id (UUID, PK)
- user_id (UUID, FK)
- client_id (UUID, FK to crm_clients)
- name, description, value, probability, status
- estimated_close_date, products, comments, weighted_value
- created_at, updated_at, closed_at

**crm_followups**
- id (UUID, PK)
- user_id (UUID, FK)
- client_id (UUID, FK to crm_clients)
- type, title, description
- scheduled_date, completed_date, result, notes
- completed, tags
- created_at, updated_at

## Error Handling

All services return `null` or empty arrays on error:

```typescript
const client = await clientsService.getClientById('invalid-id');
if (!client) {
  console.log('Client not found or error occurred');
}
```

## Integration with useCRM Hook

Services work seamlessly with `useCRM()` hook for React Query caching:

```typescript
import { useCRM } from '@/hooks/useCRM';

export function Component() {
  const { contacts, createContact, deleteContact } = useCRM();
  
  // Hook handles caching, loading states, and mutations
}
```

