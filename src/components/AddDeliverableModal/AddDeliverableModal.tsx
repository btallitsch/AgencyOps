import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Deliverable, Client, Project } from '@/types';
import { ALL_OWNERS } from '@/data/mockData';
import styles from './AddDeliverableModal.module.css';

interface AddDeliverableModalProps {
  clients: Client[];
  projects: Project[];
  editingDeliverable?: Deliverable | null;
  onSave: (data: Omit<Deliverable, 'id' | 'createdAt'>) => void;
  onUpdate: (id: string, data: Partial<Deliverable>) => void;
  onClose: () => void;
  getProjectsForClient: (clientId: string) => Project[];
}

const EMPTY_FORM = {
  title: '',
  description: '',
  clientId: '',
  projectId: '',
  status: 'not_started' as Deliverable['status'],
  owner: '',
  dueDate: '',
  tags: '',
};

export function AddDeliverableModal({
  clients,
  editingDeliverable,
  onSave,
  onUpdate,
  onClose,
  getProjectsForClient,
}: AddDeliverableModalProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const isEditing = Boolean(editingDeliverable);

  useEffect(() => {
    if (editingDeliverable) {
      setForm({
        title: editingDeliverable.title,
        description: editingDeliverable.description,
        clientId: editingDeliverable.clientId,
        projectId: editingDeliverable.projectId,
        status: editingDeliverable.status,
        owner: editingDeliverable.owner,
        dueDate: editingDeliverable.dueDate,
        tags: editingDeliverable.tags.join(', '),
      });
    }
  }, [editingDeliverable]);

  const availableProjects = form.clientId ? getProjectsForClient(form.clientId) : [];

  const handleSubmit = () => {
    if (!form.title || !form.clientId || !form.owner || !form.dueDate) return;
    const data = {
      title: form.title.trim(),
      description: form.description.trim(),
      clientId: form.clientId,
      projectId: form.projectId || availableProjects[0]?.id || '',
      status: form.status,
      owner: form.owner,
      dueDate: form.dueDate,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    if (isEditing && editingDeliverable) {
      onUpdate(editingDeliverable.id, data);
    } else {
      onSave(data);
    }
    onClose();
  };

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [key]: e.target.value }));

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{isEditing ? 'Edit Deliverable' : 'Add Deliverable'}</h2>
          <button className={styles.closeBtn} onClick={onClose}><X size={16} /></button>
        </div>

        <div className={styles.body}>
          <div className={styles.field}>
            <label className={styles.label}>Title *</label>
            <input className={styles.input} value={form.title} onChange={set('title')} placeholder="e.g. Homepage Copy v2" />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Client *</label>
              <select className={styles.select} value={form.clientId} onChange={(e) => setForm((p) => ({ ...p, clientId: e.target.value, projectId: '' }))}>
                <option value="">Select client…</option>
                {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Project</label>
              <select className={styles.select} value={form.projectId} onChange={set('projectId')} disabled={!form.clientId}>
                <option value="">Select project…</option>
                {availableProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Owner *</label>
              <select className={styles.select} value={form.owner} onChange={set('owner')}>
                <option value="">Select owner…</option>
                {ALL_OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Due Date *</label>
              <input className={styles.input} type="date" value={form.dueDate} onChange={set('dueDate')} />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Status</label>
              <select className={styles.select} value={form.status} onChange={set('status')}>
                <option value="not_started">Not Started</option>
                <option value="in_progress">In Progress</option>
                <option value="in_review">In Review</option>
                <option value="approved">Approved</option>
                <option value="blocked">Blocked</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Tags <span className={styles.hint}>(comma-separated)</span></label>
              <input className={styles.input} value={form.tags} onChange={set('tags')} placeholder="design, copy, web" />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <textarea className={styles.textarea} value={form.description} onChange={set('description')} rows={3} placeholder="Brief description of this deliverable…" />
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button
            className={styles.saveBtn}
            onClick={handleSubmit}
            disabled={!form.title || !form.clientId || !form.owner || !form.dueDate}
          >
            {isEditing ? 'Save Changes' : 'Add Deliverable'}
          </button>
        </div>
      </div>
    </div>
  );
}
