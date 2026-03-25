import { useAgencyOps } from '@/hooks/useAgencyOps';
import { Layout } from '@/components/Layout/Layout';
import { Dashboard } from '@/components/Dashboard/Dashboard';
import { DeliverablesView } from '@/components/Dashboard/DeliverablesView';
import { AddDeliverableModal } from '@/components/AddDeliverableModal/AddDeliverableModal';

export function App() {
  const ctx = useAgencyOps();
  const { modal, activeView, alerts, clientSummaries, ownerWorkloads, metrics, filters } = ctx;

  return (
    <Layout
      activeView={activeView}
      onViewChange={ctx.setActiveView}
      alertCount={alerts.length}
    >
      {activeView === 'dashboard' ? (
        <Dashboard
          metrics={metrics}
          clientSummaries={clientSummaries}
          alerts={alerts}
          ownerWorkloads={ownerWorkloads}
          activeClientId={filters.clientId}
          onClientFilter={(id) => ctx.updateFilter('clientId', id)}
          onAddDeliverable={() => ctx.openModal('add_deliverable')}
          onGoToDeliverables={() => ctx.setActiveView('deliverables')}
        />
      ) : (
        <DeliverablesView ctx={ctx} />
      )}

      {(modal.type === 'add_deliverable' || modal.type === 'edit_deliverable') && (
        <AddDeliverableModal
          clients={ctx.clients}
          projects={ctx.projects}
          editingDeliverable={modal.type === 'edit_deliverable' ? modal.payload : null}
          onSave={ctx.addDeliverable}
          onUpdate={ctx.updateDeliverable}
          onClose={ctx.closeModal}
          getProjectsForClient={ctx.getProjectsForClient}
        />
      )}
    </Layout>
  );
}
