import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { OwnerWorkload } from '@/types';
import styles from './WorkloadChart.module.css';

interface WorkloadChartProps {
  workloads: OwnerWorkload[];
}

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: TooltipPayload[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipName}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} className={styles.tooltipRow}>
          <span className={styles.tooltipDot} style={{ background: p.color }} />
          <span>{p.name}: <strong>{p.value}</strong></span>
        </div>
      ))}
    </div>
  );
};

export function WorkloadChart({ workloads }: WorkloadChartProps) {
  const data = workloads.map((w) => ({
    name: w.owner.split(' ')[0],
    fullName: w.owner,
    Active: w.active,
    Completed: w.completed,
    Overdue: w.overdue,
  }));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>Team Workload</span>
        <div className={styles.legend}>
          <span className={styles.legendItem}><span style={{ background: '#6366f1' }} className={styles.legendDot} />Active</span>
          <span className={styles.legendItem}><span style={{ background: '#10b981' }} className={styles.legendDot} />Done</span>
          <span className={styles.legendItem}><span style={{ background: '#ef4444' }} className={styles.legendDot} />Overdue</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} barSize={14} barCategoryGap="35%">
          <XAxis
            dataKey="name"
            tick={{ fill: '#8b92a8', fontSize: 11, fontFamily: 'DM Mono, monospace' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#8b92a8', fontSize: 10, fontFamily: 'DM Mono, monospace' }}
            axisLine={false}
            tickLine={false}
            width={20}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="Active" fill="#6366f1" radius={[3, 3, 0, 0]}>
            {data.map((_, idx) => <Cell key={idx} fill="#6366f1" fillOpacity={0.85} />)}
          </Bar>
          <Bar dataKey="Completed" fill="#10b981" radius={[3, 3, 0, 0]}>
            {data.map((_, idx) => <Cell key={idx} fill="#10b981" fillOpacity={0.75} />)}
          </Bar>
          <Bar dataKey="Overdue" fill="#ef4444" radius={[3, 3, 0, 0]}>
            {data.map((_, idx) => <Cell key={idx} fill="#ef4444" fillOpacity={0.8} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
