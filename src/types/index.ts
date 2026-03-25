// ─── Enumerations ────────────────────────────────────────────────────────────

export type DeliverableStatus =
  | 'not_started'
  | 'in_progress'
  | 'in_review'
  | 'approved'
  | 'blocked'
  | 'completed';

export type IntelligenceAlertType =
  | 'client_at_risk'
  | 'deadline_risk'
  | 'workload_imbalance'
  | 'scope_creep';

export type AlertSeverity = 'critical' | 'warning' | 'info';

// ─── Core Entities ───────────────────────────────────────────────────────────

export interface Client {
  id: string;
  name: string;
  logoInitials: string;
  color: string;           // accent color for this client
  contractedDeliverables: number; // original scope count
  monthlyValue: number;    // MRR for at-risk revenue calculation
  startDate: string;       // ISO date
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface Deliverable {
  id: string;
  clientId: string;
  projectId: string;
  title: string;
  description: string;
  status: DeliverableStatus;
  owner: string;
  dueDate: string;         // ISO date
  createdAt: string;       // ISO date
  completedAt?: string;    // ISO date
  tags: string[];
}

// ─── Intelligence Layer ───────────────────────────────────────────────────────

export interface IntelligenceAlert {
  id: string;
  type: IntelligenceAlertType;
  severity: AlertSeverity;
  title: string;
  description: string;
  affectedClientId?: string;
  affectedOwner?: string;
  metadata: Record<string, unknown>;
}

// ─── Computed / View Models ───────────────────────────────────────────────────

export interface ClientSummary {
  client: Client;
  totalDeliverables: number;
  completedCount: number;
  overdueCount: number;
  inProgressCount: number;
  blockedCount: number;
  completionRate: number;  // 0–100
  isScopeCreeped: boolean;
}

export interface OwnerWorkload {
  owner: string;
  total: number;
  completed: number;
  active: number;
  overdue: number;
}

export interface DashboardMetrics {
  totalClients: number;
  totalDeliverables: number;
  overdueCount: number;
  completedThisWeek: number;
  atRiskClientCount: number;
  avgCompletionRate: number;
}

// ─── UI State ─────────────────────────────────────────────────────────────────

export type SortField = 'dueDate' | 'client' | 'status' | 'owner' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface TableSort {
  field: SortField;
  direction: SortDirection;
}

export interface FilterState {
  clientId: string | null;
  status: DeliverableStatus | null;
  owner: string | null;
  search: string;
}

export type ModalType = 'add_deliverable' | 'edit_deliverable' | 'view_client' | null;

export interface ModalState {
  type: ModalType;
  payload?: Deliverable | null;
}
