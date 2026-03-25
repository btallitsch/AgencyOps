import type { DeliverableStatus } from '@/types';
import styles from './StatusBadge.module.css';

const STATUS_LABELS: Record<DeliverableStatus, string> = {
  not_started: 'Not Started',
  in_progress:  'In Progress',
  in_review:    'In Review',
  approved:     'Approved',
  blocked:      'Blocked',
  completed:    'Completed',
};

interface StatusBadgeProps {
  status: DeliverableStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[status]} ${styles[size]}`}>
      <span className={styles.dot} />
      {STATUS_LABELS[status]}
    </span>
  );
}
