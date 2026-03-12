import React, { useState, useEffect } from 'react';

const s = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { background: '#fff', borderRadius: '16px', padding: '2rem', width: '100%', maxWidth: '500px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  title: { fontSize: '1.25rem', fontWeight: '700', color: '#1e293b', marginBottom: '1.5rem' },
  group: { marginBottom: '1.25rem' },
  label: { display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.4rem' },
  input: { width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' },
  select: { width: '100%', padding: '0.75rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box', background: '#fff' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  btnRow: { display: 'flex', gap: '0.75rem', marginTop: '1.5rem' },
  btnPrimary: { flex: 1, padding: '0.75rem', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer' },
  btnSecondary: { flex: 1, padding: '0.75rem', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer' },
};

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

export default function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({ title: task.title || '', description: task.description || '', status: task.status || 'todo', priority: task.priority || 'medium', dueDate: task.dueDate || '' });
    } else {
      setForm(EMPTY);
    }
  }, [task]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(form);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <h2 style={s.title}>{task ? '✏️ Edit Task' : '➕ New Task'}</h2>
        <form onSubmit={handleSubmit}>
          <div style={s.group}>
            <label style={s.label}>Title *</label>
            <input style={s.input} value={form.title} onChange={set('title')} placeholder="What needs to be done?" required maxLength={200} />
          </div>
          <div style={s.group}>
            <label style={s.label}>Description</label>
            <textarea style={{ ...s.input, minHeight: '80px', resize: 'vertical' }} value={form.description} onChange={set('description')} placeholder="Add details (optional)" />
          </div>
          <div style={s.row}>
            <div style={s.group}>
              <label style={s.label}>Status</label>
              <select style={s.select} value={form.status} onChange={set('status')}>
                <option value="todo">📋 To Do</option>
                <option value="in_progress">🔄 In Progress</option>
                <option value="done">✅ Done</option>
              </select>
            </div>
            <div style={s.group}>
              <label style={s.label}>Priority</label>
              <select style={s.select} value={form.priority} onChange={set('priority')}>
                <option value="low">🔵 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>
          <div style={s.group}>
            <label style={s.label}>Due Date</label>
            <input style={s.input} type="date" value={form.dueDate} onChange={set('dueDate')} />
          </div>
          <div style={s.btnRow}>
            <button type="button" style={s.btnSecondary} onClick={onClose}>Cancel</button>
            <button type="submit" style={{ ...s.btnPrimary, opacity: loading ? 0.7 : 1 }} disabled={loading}>
              {loading ? 'Saving…' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
