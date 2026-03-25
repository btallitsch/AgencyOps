import { useState, useMemo, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type {
  Deliverable,
  FilterState,
  TableSort,
  ModalState,
} from '@/types';
import { MOCK_CLIENTS, MOCK_PROJECTS, MOCK_DELIVERABLES } from '@/data/mockData';
import {
  generateIntelligenceAlerts,
  buildClientSummary,
  buildOwnerWorkloads,
  buildDashboardMetrics,
  filterDeliverables,
  sortDeliverables,
} from '@/utils/intelligence';

export function useAgencyOps() {
  // ─── Raw State ──────────────────────────────────────────────────────────────
  const [clients] = useState(MOCK_CLIENTS);
  const [projects] = useState(MOCK_PROJECTS);
  const [deliverables, setDeliverables] = useState<Deliverable[]>(MOCK_DELIVERABLES);

  // ─── UI State ───────────────────────────────────────────────────────────────
  const [filters, setFilters] = useState<FilterState>({
    clientId: null,
    status: null,
    owner: null,
    search: '',
  });

  const [sort, setSort] = useState<TableSort>({ field: 'dueDate', direction: 'asc' });

  const [modal, setModal] = useState<ModalState>({ type: null, payload: null });

  const [activeView, setActiveView] = useState<'dashboard' | 'deliverables'>('dashboard');

  // ─── Computed Intelligence ──────────────────────────────────────────────────
  const alerts = useMemo(
    () => generateIntelligenceAlerts(clients, deliverables),
    [clients, deliverables]
  );

  const clientSummaries = useMemo(
    () => clients.map((c) => buildClientSummary(c, deliverables)),
    [clients, deliverables]
  );

  const ownerWorkloads = useMemo(
    () => buildOwnerWorkloads(deliverables),
    [deliverables]
  );

  const metrics = useMemo(
    () => buildDashboardMetrics(clients, deliverables),
    [clients, deliverables]
  );

  // ─── Filtered + Sorted Deliverables ─────────────────────────────────────────
  const visibleDeliverables = useMemo(() => {
    const filtered = filterDeliverables(deliverables, filters);
    return sortDeliverables(filtered, sort, clients);
  }, [deliverables, filters, sort, clients]);

  // ─── Actions ────────────────────────────────────────────────────────────────
  const addDeliverable = useCallback(
    (data: Omit<Deliverable, 'id' | 'createdAt'>) => {
      const newDeliverable: Deliverable = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString().split('T')[0],
      };
      setDeliverables((prev) => [...prev, newDeliverable]);
    },
    []
  );

  const updateDeliverable = useCallback(
    (id: string, updates: Partial<Deliverable>) => {
      setDeliverables((prev) =>
        prev.map((d) => {
          if (d.id !== id) return d;
          const updated = { ...d, ...updates };
          // Auto-set completedAt when status flips to completed
          if (
            updates.status === 'completed' &&
            d.status !== 'completed' &&
            !updated.completedAt
          ) {
            updated.completedAt = new Date().toISOString().split('T')[0];
          }
          return updated;
        })
      );
    },
    []
  );

  const deleteDeliverable = useCallback((id: string) => {
    setDeliverables((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ clientId: null, status: null, owner: null, search: '' });
  }, []);

  const toggleSort = useCallback((field: TableSort['field']) => {
    setSort((prev) =>
      prev.field === field
        ? { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { field, direction: 'asc' }
    );
  }, []);

  const openModal = useCallback((type: ModalState['type'], payload?: Deliverable | null) => {
    setModal({ type, payload: payload ?? null });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ type: null, payload: null });
  }, []);

  // ─── Derived helpers ─────────────────────────────────────────────────────────
  const getClientById = useCallback(
    (id: string) => clients.find((c) => c.id === id),
    [clients]
  );

  const getProjectById = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  );

  const getProjectsForClient = useCallback(
    (clientId: string) => projects.filter((p) => p.clientId === clientId),
    [projects]
  );

  return {
    // Data
    clients,
    projects,
    deliverables,
    visibleDeliverables,
    // Intelligence
    alerts,
    clientSummaries,
    ownerWorkloads,
    metrics,
    // UI state
    filters,
    sort,
    modal,
    activeView,
    // Actions
    addDeliverable,
    updateDeliverable,
    deleteDeliverable,
    updateFilter,
    clearFilters,
    toggleSort,
    openModal,
    closeModal,
    setActiveView,
    // Helpers
    getClientById,
    getProjectById,
    getProjectsForClient,
  };
}
