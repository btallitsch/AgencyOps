import { ArrowUpDown, ArrowUp, ArrowDown, Pencil, Trash2, Clock } from 'lucide-react';
import type { Deliverable, TableSort, SortField } from '@/types';
import type { useAgencyOps } from '@/hooks/useAgencyOps';
import { StatusBadge } from '@/components/StatusBadge/StatusBadge';
import { dueDateLabel, isOverdue } from '@/utils/dateUtils';
import styles from './DeliverableTable.module.css';

type AgencyOpsContext = ReturnType<typeof useAgencyOps>;

interface DeliverableTableProps {
  deliverables: Deliverable[];
  sort: TableSort;
  onSort: (field: SortField) => void;
  onEdit: (d: Deliverable) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Deliverable['status']) => void;
  getClientById: AgencyOpsContext['getClientById'];
}

const STATUSES: Deliverable['status'][] = [
  'not_started', 'in_progress', 'in_review', 'approved', 'blocked', 'completed',
];

function SortIcon({ field, sort }: { field: SortField; sort: TableSort }) {
  if (sort.field !== field) return <ArrowUpDown size={12} className={styles.sortIconInactive} />;
  return sort.direction === 'asc'
    ? <ArrowUp size={12} className={styles.sortIconActive} />
    : <ArrowDown size={12} className={styles.sortIconActive} />;
}

export function DeliverableTable({
  deliverables,
  sort,
  onSort,
  onEdit,
  onDelete,
  onStatusChange,
  getClientById,
}: DeliverableTableProps) {
  if (deliverables.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>◎</span>
        <span>No deliverables match your filters.</span>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {(['title', 'client', 'status', 'owner', 'dueDate'] as SortField[]).map((f) => (
              <th key={f} className={styles.th}>
                <button className={styles.thBtn} onClick={() => onSort(f)}>
                  {f === 'dueDate' ? 'Due' : f.charAt(0).toUpperCase() + f.slice(1)}
                  <SortIcon field={f} sort={sort} />
                </button>
              </th>
            ))}
            <th className={styles.th}><span className={styles.thLabel}>Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {deliverables.map((d, i) => {
            const client = getClientById(d.clientId);
            const overdue = isOverdue(d.dueDate, d.status);
            return (
              <tr
                key={d.id}
                className={`${styles.row} ${overdue ? styles.rowOverdue : ''}`}
                style={{ animationDelay: `${i * 20}ms` }}
              >
                <td className={styles.td}>
                  <div className={styles.titleCell}>
                    <span className={styles.titleText}>{d.title}</span>
                    {d.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </td>
                <td className={styles.td}>
                  {client && (
                    <div className={styles.clientCell}>
                      <span
                        className={styles.clientDot}
                        style={{ background: client.color }}
                      />
                      <span className={styles.clientName}>{client.name}</span>
                    </div>
                  )}
                </td>
                <td className={styles.td}>
                  <select
                    className={styles.statusSelect}
                    value={d.status}
                    onChange={(e) => onStatusChange(d.id, e.target.value as Deliverable['status'])}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </option>
                    ))}
                  </select>
                  <StatusBadge status={d.status} size="sm" />
                </td>
                <td className={styles.td}>
                  <span className={styles.owner}>{d.owner}</span>
                </td>
                <td className={styles.td}>
                  <span className={`${styles.dueDate} ${overdue ? styles.dueDateOverdue : ''}`}>
                    {overdue && <Clock size={11} />}
                    {dueDateLabel(d.dueDate, d.status)}
                  </span>
                </td>
                <td className={styles.td}>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn} onClick={() => onEdit(d)} title="Edit">
                      <Pencil size={13} />
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.actionDelete}`}
                      onClick={() => onDelete(d.id)}
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
