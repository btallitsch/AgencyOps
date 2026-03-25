import { LayoutDashboard, ListChecks, Zap } from 'lucide-react';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
  activeView: 'dashboard' | 'deliverables';
  onViewChange: (view: 'dashboard' | 'deliverables') => void;
  alertCount: number;
}

export function Layout({ children, activeView, onViewChange, alertCount }: LayoutProps) {
  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <Zap size={16} fill="currentColor" />
          </div>
          <div>
            <div className={styles.brandName}>AgencyOps</div>
            <div className={styles.brandSub}>Delivery Intelligence</div>
          </div>
        </div>

        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${activeView === 'dashboard' ? styles.active : ''}`}
            onClick={() => onViewChange('dashboard')}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>
          <button
            className={`${styles.navItem} ${activeView === 'deliverables' ? styles.active : ''}`}
            onClick={() => onViewChange('deliverables')}
          >
            <ListChecks size={16} />
            <span>Deliverables</span>
          </button>
        </nav>

        <div className={styles.sidebarFooter}>
          {alertCount > 0 && (
            <div className={styles.alertBadge}>
              <span className={styles.alertDot} />
              <span>{alertCount} active alert{alertCount !== 1 ? 's' : ''}</span>
            </div>
          )}
          <div className={styles.version}>v0.1.0 · MVP</div>
        </div>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
