import { AlertTriangle, TrendingUp } from 'lucide-react';
import type { ClientSummary } from '@/types';
import styles from './ClientSummaryBar.module.css';

interface ClientSummaryBarProps {
  summaries: ClientSummary[];
  onClientFilter: (clientId: string | null) => void;
  activeClientId: string | null;
}

export function ClientSummaryBar({ summaries, onClientFilter, activeClientId }: ClientSummaryBarProps) {
  return (
    <div className={styles.container}>
      {summaries.map((s, i) => {
        const isActive = activeClientId === s.client.id;
        const isAtRisk = s.overdueCount >= 2 || s.blockedCount >= 1;

        return (
          <button
            key={s.client.id}
            className={`${styles.card} ${isActive ? styles.active : ''} ${isAtRisk ? styles.atRisk : ''}`}
            style={{ '--client-color': s.client.color, animationDelay: `${i * 50}ms` } as React.CSSProperties}
            onClick={() => onClientFilter(isActive ? null : s.client.id)}
          >
            <div className={styles.header}>
              <div className={styles.logo} style={{ background: s.client.color + '22', color: s.client.color }}>
                {s.client.logoInitials}
              </div>
              <div className={styles.indicators}>
                {isAtRisk && <AlertTriangle size={12} className={styles.riskIcon} />}
                {s.isScopeCreeped && <TrendingUp size={12} className={styles.creepIcon} />}
              </div>
            </div>

            <div className={styles.name}>{s.client.name}</div>

            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${s.completionRate}%`, background: s.client.color }}
              />
            </div>

            <div className={styles.stats}>
              <span className={styles.stat}>
                <span className={styles.statVal}>{s.completionRate}%</span>
                <span className={styles.statLabel}>done</span>
              </span>
              {s.overdueCount > 0 && (
                <span className={`${styles.stat} ${styles.statOverdue}`}>
                  <span className={styles.statVal}>{s.overdueCount}</span>
                  <span className={styles.statLabel}>overdue</span>
                </span>
              )}
              {s.blockedCount > 0 && (
                <span className={`${styles.stat} ${styles.statBlocked}`}>
                  <span className={styles.statVal}>{s.blockedCount}</span>
                  <span className={styles.statLabel}>blocked</span>
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
