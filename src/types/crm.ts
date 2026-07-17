/**
 * @file crm.ts
 * @description Complete TypeScript types for CRM System
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Estados posibles de un cliente
 */
export enum ClientStatus {
  PROSPECT = 'prospect',
  CONTACTED = 'contacted',
  MEETING = 'meeting',
  PROPOSAL = 'proposal',
  NEGOTIATION = 'negotiation',
  WON = 'won',
  LOST = 'lost',
  CLIENT = 'client',
  SUPPLIER = 'supplier',
  ALLY = 'ally',
  INACTIVE = 'inactive',
}

/**
 * Prioridades de clientes/oportunidades
 */
export enum ClientPriority {
  CRITICAL = 'critical',
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

/**
 * Tipos de seguimiento
 */
export enum FollowupType {
  CALL = 'call',
  EMAIL = 'email',
  MEETING = 'meeting',
  MESSAGE = 'message',
  VISIT = 'visit',
  PROPOSAL = 'proposal',
  CONTRACT = 'contract',
  OTHER = 'other',
}

/**
 * Resultados posibles de un seguimiento
 */
export enum FollowupResult {
  SUCCESSFUL = 'successful',
  POSTPONED = 'postponed',
  FAILED = 'failed',
  RESCHEDULED = 'rescheduled',
  COMPLETED = 'completed',
  PENDING = 'pending',
}

/**
 * Estados de oportunidades
 */
export enum OpportunityStatus {
  DISCOVERY = 'discovery',
  PROPOSAL = 'proposal',
  NEGOTIATION = 'negotiation',
  WON = 'won',
  LOST = 'lost',
}

/**
 * Origen del cliente
 */
export enum ClientOrigin {
  REFERRAL = 'referral',
  WEBSITE = 'website',
  SOCIAL_MEDIA = 'social_media',
  ADVERTISING = 'advertising',
  COLD_CALL = 'cold_call',
  EMAIL = 'email',
  TRADE_SHOW = 'trade_show',
  OTHER = 'other',
}

// ============================================================================
// INTERFACES
// ============================================================================

/**
 * Cliente CRM
 */
export interface CRMClient {
  id: string;
  user_id: string;

  // Información General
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

  // Información Comercial
  status: ClientStatus;
  priority: ClientPriority;
  estimated_value?: number;
  closure_probability?: number;
  origin?: ClientOrigin;

  // Historial
  last_contact?: string;
  next_followup?: string;

  // Metadata
  tags?: string[];
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

/**
 * Empresa asociada a un cliente
 */
export interface CRMCompany {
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

/**
 * Oportunidad de venta
 */
export interface CRMOpportunity {
  id: string;
  user_id: string;
  client_id: string;

  // Información Básica
  name: string;
  description?: string;
  value: number;
  probability: number; // 0-100%
  status: OpportunityStatus;

  // Fechas
  estimated_close_date?: string;
  created_at: string;
  updated_at: string;
  closed_at?: string;

  // Productos/Servicios
  products?: string[];
  comments?: string;

  // Cálculos
  weighted_value?: number; // value * probability
}

/**
 * Seguimiento a cliente
 */
export interface CRMFollowup {
  id: string;
  user_id: string;
  client_id: string;

  // Información
  type: FollowupType;
  title: string;
  description?: string;

  // Fechas
  scheduled_date: string;
  completed_date?: string;

  // Resultado
  result?: FollowupResult;
  notes?: string;

  // Metadata
  completed: boolean;
  tags?: string[];
  created_at: string;
  updated_at: string;
}

/**
 * Tarea CRM (vinculada con módulo de tareas)
 */
export interface CRMTask {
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

/**
 * Estadísticas del CRM
 */
export interface CRMStats {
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

/**
 * Historial de actividad de cliente
 */
export interface CRMActivity {
  id: string;
  client_id: string;
  user_id: string;
  type: 'created' | 'updated' | 'status_changed' | 'followup_created' | 'followup_completed' | 'deleted' | 'note' | 'opportunity_created' | 'task_created' | 'document_added';
  description: string;
  old_value?: string;
  new_value?: string;
  created_at: string;
}

/**
 * Documento asociado a un cliente
 */
export interface CRMDocument {
  id: string;
  client_id: string;
  name: string;
  url: string;
  type: 'pdf' | 'excel' | 'word' | 'ppt' | 'image' | 'audio' | 'video' | 'other';
  size: number;
  uploaded_at: string;
}

/**
 * Comentario de cliente
 */
export interface CRMComment {
  id: string;
  client_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  // Never delete, only add to history
}

/**
 * Vista Kanban - Tarjeta de cliente
 */
export interface CRMKanbanCard {
  id: string;
  client: CRMClient;
  status: ClientStatus;
  priority: ClientPriority;
  value: number;
  nextFollowup?: string;
}

/**
 * Filtros para búsqueda de clientes
 */
export interface CRMFilters {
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

/**
 * Estadísticas de pipeline
 */
export interface CRMPipelineStats {
  prospect: number;
  contacted: number;
  meeting: number;
  proposal: number;
  negotiation: number;
  won: number;
  lost: number;
  total_value: number;
  weighted_value: number;
}
