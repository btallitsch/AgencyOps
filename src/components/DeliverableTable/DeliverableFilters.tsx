import { Search, X, Plus } from 'lucide-react';
import type { FilterState, DeliverableStatus } from '@/types';
import type { Client } from '@/types';
import { ALL_OWNERS } from '@/data/mockData';
import styles from './DeliverableFilters.module.css';

const STATUSES: { value: DeliverableStatus; label: string }[] = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'in_review', label: 'In Review' },
  { value: 'approved', label: 'Approved' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'completed', label: 'Completed' },
];

interface DeliverableFiltersProps {
  filters: FilterState;
  clients: Client[];
  visibleCount: number;
  totalCount: number;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onClearFilters: () => void;
  onAdd: () => void;
}

export function DeliverableFilters({
  filters,
  clients,
  visibleCount,
  totalCount,
  onFilterChange,
  onClearFilters,
  onAdd,
}: DeliverableFiltersProps) {
  const hasFilters = filters.clientId || filters.status || filters.owner || filters.search;

  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.searchWrap}>
          <Search size={13} className={styles.searchIcon} />
          <input
            className={styles.search}
            placeholder="Search deliverables…"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button className={styles.clearSearch} onClick={() => onFilterChange('search', '')}>
              <X size={12} />
            </button>
          )}
        </div>

        <select
          className={styles.select}
          value={filters.clientId ?? ''}
          onChange={(e) => onFilterChange('clientId', e.target.value || null)}
        >
          <option value="">All Clients</option>
          {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <select
          className={styles.select}
          value={filters.status ?? ''}
          onChange={(e) => onFilterChange('status', (e.target.value as DeliverableStatus) || null)}
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        <select
          className={styles.select}
          value={filters.owner ?? ''}
          onChange={(e) => onFilterChange('owner', e.target.value || null)}
        >
          <option value="">All Owners</option>
          {ALL_OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>

        {hasFilters && (
          <button className={styles.clearBtn} onClick={onClearFilters}>
            <X size={11} /> Clear
          </button>
        )}
      </div>

      <div className={styles.right}>
        <span className={styles.count}>
          {visibleCount} of {totalCount}
        </span>
        <button className={styles.addBtn} onClick={onAdd}>
          <Plus size={13} /> Add
        </button>
      </div>
    </div>
  );
}
