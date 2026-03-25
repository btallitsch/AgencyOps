import { TrendingUp, Users, AlertTriangle, CheckCircle2, Activity, Plus } from 'lucide-react';
import type { DashboardMetrics, ClientSummary, IntelligenceAlert, OwnerWorkload } from '@/types';
import { IntelligenceAlerts } from '@/components/IntelligenceAlerts/IntelligenceAlerts';
import { ClientSummaryBar } from '@/components/ClientSummaryBar/ClientSummaryBar';
import { WorkloadChart } from '@/components/WorkloadChart/WorkloadChart';
import styles from './Dashboard.module.css';

interface DashboardProps {
  metrics: DashboardMetrics;
  clientSummaries: ClientSummary[];
  alerts: IntelligenceAlert[];
  ownerWorkloads: OwnerWorkload[];
  activeClientId: string | null;
  onClientFilter: (clientId: string | null) => void;
  onAddDeliverable: () => void;
  onGoToDeliverables: () => void;
}

export function Dashboard({
  metrics,
  clientSummaries,
  alerts,
  ownerWorkloads,
  activeClientId,
  onClientFilter,
  onAddDeliverable,
  onGoToDeliverables,
}: DashboardProps) {
  return (
    <div className={styles.root}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Command Center</h1>
          <p className={styles.pageSubtitle}>
            {metrics.totalClients} clients · {metrics.totalDeliverables} deliverables tracked
          </p>
        </div>
        <button className={styles.addBtn} onClick={onAddDeliverable}>
          <Plus size={14} />
          Add Deliverable
        </button>
      </div>

      {/* KPI Row */}
      <div className={styles.kpiRow}>
        {[
          {
            icon: Users,
            label: 'Active Clients',
            value: metrics.totalClients,
            sub: `${metrics.atRiskClientCount} at risk`,
            accent: metrics.atRiskClientCount > 0 ? 'var(--severity-warning)' : 'var(--accent)',
          },
          {
            icon: Activity,
            label: 'Total Deliverables',
            value: metrics.totalDeliverables,
            sub: 'across all projects',
            accent: 'var(--accent)',
          },
          {
            icon: AlertTriangle,
            label: 'Overdue',
            value: metrics.overdueCount,
            sub: 'need attention',
            accent: metrics.overdueCount > 0 ? 'var(--severity-critical)' : 'var(--status-completed)',
          },
          {
            icon: CheckCircle2,
            label: 'Done This Week',
            value: metrics.completedThisWeek,
            sub: 'completed',
            accent: 'var(--status-completed)',
          },
          {
            icon: TrendingUp,
            label: 'Avg Completion',
            value: `${metrics.avgCompletionRate}%`,
            sub: 'across all clients',
            accent: 'var(--status-approved)',
          },
        ].map(({ icon: Icon, label, value, sub, accent }, i) => (
          <div key={label} className={styles.kpi} style={{ animationDelay: `${i * 60}ms` }}>
            <div className={styles.kpiIcon} style={{ color: accent, background: accent + '18' }}>
              <Icon size={16} />
            </div>
            <div>
              <div className={styles.kpiValue} style={{ color: accent }}>{value}</div>
              <div className={styles.kpiLabel}>{label}</div>
              <div className={styles.kpiSub}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Intelligence Alerts */}
      <IntelligenceAlerts alerts={alerts} />

      {/* Client Summary */}
      <div className={styles.sectionHeader}>
        <span className={styles.sectionTitle}>Client Health</span>
        <span className={styles.sectionHint}>Click to filter deliverables</span>
      </div>
      <ClientSummaryBar
        summaries={clientSummaries}
        onClientFilter={onClientFilter}
        activeClientId={activeClientId}
      />

      {/* Bottom row: workload + quick actions */}
      <div className={styles.bottomRow}>
        <WorkloadChart workloads={ownerWorkloads} />

        <div className={styles.quickActions}>
          <div className={styles.sectionTitle} style={{ marginBottom: '12px' }}>Quick Actions</div>
          <button className={styles.qaBtn} onClick={onAddDeliverable}>
            <Plus size={14} />
            New Deliverable
          </button>
          <button className={styles.qaBtn} onClick={onGoToDeliverables}>
            <Activity size={14} />
            View All Deliverables
          </button>
          <div className={styles.qaStats}>
            <div className={styles.qaStatRow}>
              <span>Scope creep detected</span>
              <span className={styles.qaStatBadge} style={{ color: 'var(--severity-warning)' }}>
                {clientSummaries.filter((s) => s.isScopeCreeped).length} clients
              </span>
            </div>
            <div className={styles.qaStatRow}>
              <span>Active intelligence alerts</span>
              <span className={styles.qaStatBadge} style={{ color: 'var(--accent)' }}>
                {alerts.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
