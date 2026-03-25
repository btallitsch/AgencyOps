import { IntelligenceAlerts } from '@/components/IntelligenceAlerts/IntelligenceAlerts';
import { DeliverableTable } from '@/components/DeliverableTable/DeliverableTable';
import { DeliverableFilters } from '@/components/DeliverableTable/DeliverableFilters';
import type { useAgencyOps } from '@/hooks/useAgencyOps';

type AgencyOpsContext = ReturnType<typeof useAgencyOps>;

interface DeliverablesViewProps {
  ctx: AgencyOpsContext;
}

export function DeliverablesView({ ctx }: DeliverablesViewProps) {
  return (
    <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1400px' }}>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)', lineHeight: 1.1 }}>
          Deliverables
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
          Full delivery board across all clients
        </p>
      </div>

      <IntelligenceAlerts alerts={ctx.alerts} />

      <DeliverableFilters
        filters={ctx.filters}
        clients={ctx.clients}
        visibleCount={ctx.visibleDeliverables.length}
        totalCount={ctx.deliverables.length}
        onFilterChange={ctx.updateFilter}
        onClearFilters={ctx.clearFilters}
        onAdd={() => ctx.openModal('add_deliverable')}
      />

      <DeliverableTable
        deliverables={ctx.visibleDeliverables}
        sort={ctx.sort}
        onSort={ctx.toggleSort}
        onEdit={(d) => ctx.openModal('edit_deliverable', d)}
        onDelete={ctx.deleteDeliverable}
        onStatusChange={(id, status) => ctx.updateDeliverable(id, { status })}
        getClientById={ctx.getClientById}
      />
    </div>
  );
}
