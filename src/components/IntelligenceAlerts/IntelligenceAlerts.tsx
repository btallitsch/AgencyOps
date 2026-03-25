import { AlertTriangle, AlertCircle, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { IntelligenceAlert } from '@/types';
import styles from './IntelligenceAlerts.module.css';

const ALERT_TYPE_LABELS: Record<string, string> = {
  client_at_risk:     'Client at Risk',
  deadline_risk:      'Deadline Risk',
  workload_imbalance: 'Workload Imbalance',
  scope_creep:        'Scope Creep',
};

const SEVERITY_ICONS = {
  critical: AlertCircle,
  warning:  AlertTriangle,
  info:     Info,
};

interface IntelligenceAlertsProps {
  alerts: IntelligenceAlert[];
}

export function IntelligenceAlerts({ alerts }: IntelligenceAlertsProps) {
  const [expanded, setExpanded] = useState(true);

  if (alerts.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>✓</span>
        <span>No active alerts — all systems green.</span>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.header} onClick={() => setExpanded(!expanded)}>
        <div className={styles.headerLeft}>
          <span className={styles.title}>Intelligence Alerts</span>
          <span className={styles.count}>{alerts.length}</span>
        </div>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {expanded && (
        <div className={styles.list}>
          {alerts.map((alert, i) => {
            const Icon = SEVERITY_ICONS[alert.severity];
            return (
              <div
                key={alert.id}
                className={`${styles.alert} ${styles[alert.severity]}`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={styles.alertIcon}>
                  <Icon size={14} />
                </div>
                <div className={styles.alertBody}>
                  <div className={styles.alertMeta}>
                    <span className={styles.alertType}>{ALERT_TYPE_LABELS[alert.type]}</span>
                    <span className={`${styles.severityTag} ${styles[alert.severity]}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className={styles.alertTitle}>{alert.title}</div>
                  <div className={styles.alertDesc}>{alert.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
