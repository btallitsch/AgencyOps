import { v4 as uuidv4 } from 'uuid';
import type {
  Client,
  Deliverable,
  IntelligenceAlert,
  ClientSummary,
  OwnerWorkload,
  DashboardMetrics,
} from '@/types';
import { isOverdue, isCompletedThisWeek, isDueSoon } from './dateUtils';

// ─── Client Summary ───────────────────────────────────────────────────────────

export function buildClientSummary(client: Client, deliverables: Deliverable[]): ClientSummary {
  const clientDeliverables = deliverables.filter((d) => d.clientId === client.id);
  const total = clientDeliverables.length;
  const completedCount = clientDeliverables.filter(
    (d) => d.status === 'completed' || d.status === 'approved'
  ).length;
  const overdueCount = clientDeliverables.filter((d) => isOverdue(d.dueDate, d.status)).length;
  const inProgressCount = clientDeliverables.filter((d) => d.status === 'in_progress').length;
  const blockedCount = clientDeliverables.filter((d) => d.status === 'blocked').length;
  const completionRate = total > 0 ? Math.round((completedCount / total) * 100) : 0;
  const isScopeCreeped = total > client.contractedDeliverables;

  return {
    client,
    totalDeliverables: total,
    completedCount,
    overdueCount,
    inProgressCount,
    blockedCount,
    completionRate,
    isScopeCreeped,
  };
}

// ─── Owner Workload ───────────────────────────────────────────────────────────

export function buildOwnerWorkloads(deliverables: Deliverable[]): OwnerWorkload[] {
  const map = new Map<string, OwnerWorkload>();

  for (const d of deliverables) {
    if (!map.has(d.owner)) {
      map.set(d.owner, { owner: d.owner, total: 0, completed: 0, active: 0, overdue: 0 });
    }
    const wl = map.get(d.owner)!;
    wl.total += 1;
    if (d.status === 'completed' || d.status === 'approved') wl.completed += 1;
    if (d.status === 'in_progress' || d.status === 'in_review') wl.active += 1;
    if (isOverdue(d.dueDate, d.status)) wl.overdue += 1;
  }

  return Array.from(map.values()).sort((a, b) => b.total - a.total);
}

// ─── Dashboard Metrics ────────────────────────────────────────────────────────

export function buildDashboardMetrics(
  clients: Client[],
  deliverables: Deliverable[]
): DashboardMetrics {
  const overdueCount = deliverables.filter((d) => isOverdue(d.dueDate, d.status)).length;
  const completedThisWeek = deliverables.filter((d) =>
    isCompletedThisWeek(d.completedAt)
  ).length;

  const summaries = clients.map((c) => buildClientSummary(c, deliverables));
  const atRiskClientCount = summaries.filter(
    (s) => s.overdueCount >= 2 || s.blockedCount >= 1
  ).length;
  const avgCompletionRate =
    summaries.length > 0
      ? Math.round(summaries.reduce((sum, s) => sum + s.completionRate, 0) / summaries.length)
      : 0;

  return {
    totalClients: clients.length,
    totalDeliverables: deliverables.length,
    overdueCount,
    completedThisWeek,
    atRiskClientCount,
    avgCompletionRate,
  };
}

// ─── Intelligence Alerts ──────────────────────────────────────────────────────

export function generateIntelligenceAlerts(
  clients: Client[],
  deliverables: Deliverable[]
): IntelligenceAlert[] {
  const alerts: IntelligenceAlert[] = [];

  // 1. CLIENT AT RISK — multiple overdue or blocked deliverables
  for (const client of clients) {
    const clientDeliverables = deliverables.filter((d) => d.clientId === client.id);
    const overdueItems = clientDeliverables.filter((d) => isOverdue(d.dueDate, d.status));
    const blockedItems = clientDeliverables.filter((d) => d.status === 'blocked');
    const isAtRisk = overdueItems.length >= 2 || (overdueItems.length >= 1 && blockedItems.length >= 1);

    if (isAtRisk) {
      const revenue = client.monthlyValue;
      alerts.push({
        id: uuidv4(),
        type: 'client_at_risk',
        severity: overdueItems.length >= 3 ? 'critical' : 'warning',
        title: `${client.name} is at risk`,
        description: `${overdueItems.length} overdue item${overdueItems.length !== 1 ? 's' : ''} and ${blockedItems.length} blocked. $${revenue.toLocaleString()}/mo at risk.`,
        affectedClientId: client.id,
        metadata: { overdueCount: overdueItems.length, blockedCount: blockedItems.length, revenue },
      });
    }
  }

  // 2. DEADLINE RISK — items due within 3 days, not complete
  const urgentItems = deliverables.filter((d) => isDueSoon(d.dueDate, d.status, 3));
  if (urgentItems.length > 0) {
    const clientNames = [
      ...new Set(
        urgentItems.map(
          (d) => clients.find((c) => c.id === d.clientId)?.name ?? 'Unknown'
        )
      ),
    ].join(', ');

    alerts.push({
      id: uuidv4(),
      type: 'deadline_risk',
      severity: urgentItems.length >= 3 ? 'critical' : 'warning',
      title: `${urgentItems.length} deadline${urgentItems.length !== 1 ? 's' : ''} within 72 hours`,
      description: `${urgentItems.map((d) => d.title).slice(0, 3).join(', ')}${urgentItems.length > 3 ? ` +${urgentItems.length - 3} more` : ''}. Clients affected: ${clientNames}.`,
      metadata: { itemIds: urgentItems.map((d) => d.id), count: urgentItems.length },
    });
  }

  // 3. WORKLOAD IMBALANCE — one owner has significantly more than others
  const workloads = buildOwnerWorkloads(deliverables);
  if (workloads.length >= 2) {
    const activeCounts = workloads.map((w) => w.active);
    const max = Math.max(...activeCounts);
    const avg = activeCounts.reduce((s, v) => s + v, 0) / activeCounts.length;

    if (max > avg * 1.8 && max >= 4) {
      const topOwner = workloads.find((w) => w.active === max)!;
      alerts.push({
        id: uuidv4(),
        type: 'workload_imbalance',
        severity: 'info',
        title: `Workload imbalance detected`,
        description: `${topOwner.owner} has ${topOwner.active} active deliverables — ${Math.round((max / avg - 1) * 100)}% above team average. Consider redistributing.`,
        affectedOwner: topOwner.owner,
        metadata: { owner: topOwner.owner, activeCount: topOwner.active, teamAvg: Math.round(avg * 10) / 10 },
      });
    }
  }

  // 4. SCOPE CREEP — client has more deliverables than contracted
  for (const client of clients) {
    const total = deliverables.filter((d) => d.clientId === client.id).length;
    if (total > client.contractedDeliverables) {
      const extra = total - client.contractedDeliverables;
      alerts.push({
        id: uuidv4(),
        type: 'scope_creep',
        severity: extra >= 3 ? 'critical' : extra >= 2 ? 'warning' : 'info',
        title: `Scope creep on ${client.name}`,
        description: `${extra} uncontracted deliverable${extra !== 1 ? 's' : ''} added beyond the original scope of ${client.contractedDeliverables}. Ensure SOW is updated.`,
        affectedClientId: client.id,
        metadata: { contracted: client.contractedDeliverables, actual: total, extra },
      });
    }
  }

  // Sort: critical first, then warning, then info
  const severityOrder: Record<string, number> = { critical: 0, warning: 1, info: 2 };
  return alerts.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
}

// ─── Filtering + Sorting ──────────────────────────────────────────────────────

export function filterDeliverables(
  deliverables: Deliverable[],
  filters: { clientId: string | null; status: string | null; owner: string | null; search: string }
): Deliverable[] {
  return deliverables.filter((d) => {
    if (filters.clientId && d.clientId !== filters.clientId) return false;
    if (filters.status && d.status !== filters.status) return false;
    if (filters.owner && d.owner !== filters.owner) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!d.title.toLowerCase().includes(q) && !d.description.toLowerCase().includes(q))
        return false;
    }
    return true;
  });
}

export function sortDeliverables(
  deliverables: Deliverable[],
  sort: { field: string; direction: 'asc' | 'desc' },
  clients: Client[]
): Deliverable[] {
  const sorted = [...deliverables].sort((a, b) => {
    let cmp = 0;
    switch (sort.field) {
      case 'dueDate':
        cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        break;
      case 'client': {
        const nameA = clients.find((c) => c.id === a.clientId)?.name ?? '';
        const nameB = clients.find((c) => c.id === b.clientId)?.name ?? '';
        cmp = nameA.localeCompare(nameB);
        break;
      }
      case 'status':
        cmp = a.status.localeCompare(b.status);
        break;
      case 'owner':
        cmp = a.owner.localeCompare(b.owner);
        break;
      case 'title':
        cmp = a.title.localeCompare(b.title);
        break;
    }
    return sort.direction === 'asc' ? cmp : -cmp;
  });
  return sorted;
}
