# CRM Types Documentation

This directory contains all TypeScript type definitions for the CRM module.

## File: crm.ts

Comprehensive type system for Customer Relationship Management.

### Enums

#### ClientStatus
Possible states of a client throughout the sales pipeline:
- `PROSPECT` - Initial prospect phase
- `CONTACTED` - Client has been contacted
- `MEETING` - Meeting scheduled or completed
- `PROPOSAL` - Proposal sent
- `NEGOTIATION` - Active negotiation
- `WON` - Deal closed successfully
- `LOST` - Deal lost
- `CLIENT` - Converted to active client
- `SUPPLIER` - Acting as supplier
- `ALLY` - Strategic ally
- `INACTIVE` - Inactive/archived

#### ClientPriority
Priority levels for clients and opportunities:
- `CRITICAL` - Highest priority
- `HIGH` - High importance
- `MEDIUM` - Standard priority
- `LOW` - Lower priority

#### FollowupType
Types of follow-up activities:
- `CALL` - Phone call
- `EMAIL` - Email communication
- `MEETING` - In-person or video meeting
- `MESSAGE` - Text or instant message
- `VISIT` - Site visit
- `PROPOSAL` - Proposal presentation
- `CONTRACT` - Contract discussion
- `OTHER` - Other activity type

#### FollowupResult
Possible outcomes of a followup:
- `SUCCESSFUL` - Successfully completed
- `POSTPONED` - Rescheduled for later
- `FAILED` - Attempt failed
- `RESCHEDULED` - Rescheduled event
- `COMPLETED` - Task completed
- `PENDING` - Still pending

#### OpportunityStatus
Stages in the sales opportunity pipeline:
- `DISCOVERY` - Initial discovery phase
- `PROPOSAL` - Proposal stage
- `NEGOTIATION` - Active negotiation
- `WON` - Deal won
- `LOST` - Deal lost

#### ClientOrigin
Where the client came from:
- `REFERRAL` - Referral from existing client
- `WEBSITE` - Website inquiry
- `SOCIAL_MEDIA` - Social media contact
- `ADVERTISING` - Ad campaign
- `COLD_CALL` - Cold call
- `EMAIL` - Email outreach
- `TRADE_SHOW` - Trade show/event
- `OTHER` - Other source

### Interfaces

#### CRMClient
Main client entity with all business information:

```typescript
interface CRMClient {
  id: string;
  user_id: string;
  
  // General Information
  name: string;
  company?: string;
  position?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  city?: string;
  address?: string;
  website?: string;
  linkedin?: string;
  instagram?: string;
  facebook?: string;
  notes?: string;
  
  // Commercial Information
  status: ClientStatus;
  priority: ClientPriority;
  estimated_value?: number;
  closure_probability?: number;
  origin?: ClientOrigin;
  
  // History
  last_contact?: string;
  next_followup?: string;
  
  // Metadata
  tags?: string[];
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}
```

**Key Fields:**
- `status` - Current position in sales pipeline
- `priority` - Importance level for action prioritization
- `estimated_value` - Potential deal value in USD
- `closure_probability` - Estimated closing chance (0-100%)
- `tags` - Custom categorization tags

#### CRMCompany
Associated company information:

```typescript
interface CRMCompany {
  id: string;
  user_id: string;
  name: string;
  industry?: string;
  size?: string;
  revenue?: number;
  website?: string;
  headquarters?: string;
  phone?: string;
  email?: string;
  notes?: string;
  tags?: string[];
  created_at: string;
  updated_at: string;
}
```

#### CRMOpportunity
Sales opportunity details:

```typescript
interface CRMOpportunity {
  id: string;
  user_id: string;
  client_id: string;
  
  // Basic Information
  name: string;
  description?: string;
  value: number;
  probability: number; // 0-100%
  status: OpportunityStatus;
  
  // Dates
  estimated_close_date?: string;
  created_at: string;
  updated_at: string;
  closed_at?: string;
  
  // Products/Services
  products?: string[];
  comments?: string;
  
  // Calculations
  weighted_value?: number; // value * probability
}
```

**Important:** `weighted_value` is automatically calculated by the API based on `value` and `probability`.

#### CRMFollowup
Follow-up activity tracking:

```typescript
interface CRMFollowup {
  id: string;
  user_id: string;
  client_id: string;
  
  // Information
  type: FollowupType;
  title: string;
  description?: string;
  
  // Dates
  scheduled_date: string;
  completed_date?: string;
  
  // Result
  result?: FollowupResult;
  notes?: string;
  
  // Metadata
  completed: boolean;
  tags?: string[];
  created_at: string;
  updated_at: string;
}
```

#### CRMTask
Task linked to a client:

```typescript
interface CRMTask {
  id: string;
  user_id: string;
  client_id: string;
  
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: ClientPriority;
  
  due_date?: string;
  completed_date?: string;
  
  created_at: string;
  updated_at: string;
}
```

#### CRMStats
Aggregated statistics:

```typescript
interface CRMStats {
  total_clients: number;
  active_clients: number;
  prospects: number;
  pending_followups: number;
  closed_sales: number;
  active_opportunities: number;
  expected_revenue: number;
  conversion_rate: number;
  avg_closure_time?: number;
  clients_by_city?: { [city: string]: number };
  clients_by_status?: { [status: string]: number };
}
```

#### CRMFilters
Search and filter parameters:

```typescript
interface CRMFilters {
  status?: ClientStatus[];
  priority?: ClientPriority[];
  city?: string[];
  company?: string[];
  responsible?: string[];
  dateRange?: {
    from: string;
    to: string;
  };
  tags?: string[];
  searchQuery?: string;
}
```

### Usage Examples

```typescript
// Creating a new client
const newClient: Omit<CRMClient, 'id' | 'created_at' | 'updated_at'> = {
  user_id: 'user-123',
  name: 'John Doe',
  company: 'Acme Corp',
  email: 'john@acme.com',
  status: ClientStatus.PROSPECT,
  priority: ClientPriority.HIGH,
  estimated_value: 50000,
  closure_probability: 60,
};

// Creating an opportunity
const opportunity: Omit<CRMOpportunity, 'id' | 'created_at' | 'updated_at'> = {
  user_id: 'user-123',
  client_id: 'client-456',
  name: 'Enterprise License Sale',
  value: 50000,
  probability: 75,
  status: OpportunityStatus.PROPOSAL,
  estimated_close_date: new Date('2024-12-31').toISOString(),
};
```

## Integration Points

- **Tasks Module**: Link CRMTask to tasks module for unified task management
- **Calendar Module**: Sync followup dates and meetings with calendar
- **Finance Module**: Convert won opportunities to income records
- **Knowledge Hub**: Attach documents and notes to clients
- **Gamification**: Awards XP for CRM activities
