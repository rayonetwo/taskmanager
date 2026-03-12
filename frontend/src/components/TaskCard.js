import React from 'react';

const STATUS_COLORS = {
  todo: { bg: '#fef3c7', text: '#92400e', label: '📋 To Do' },
  in_progress: { bg: '#dbeafe', text: '#1e40af', label: '🔄 In Progress' },
  done: { bg: '#d1fae5', text: '#065f46', label: '✅ Done' },
};

const PRIORITY_COLORS = {
  low: { color: '#64748b', label: '🔵 Low' },
  medium: { color: '#f59e0b', label: '🟡 Medium' },
  high: { color: '#ef4444', label: '🔴 High' },
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const status = STATUS_COLORS[task.status] || STATUS_COLORS.todo;
  const priority = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.medium;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '1.25rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      borderLeft: `4px solid ${priority.color}`,
      transition: 'transform 0.15s, box-shadow 0.15s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#1e293b', flex: 1, wordBreak: 'break-word', textDecoration: task.status === 'done' ? 'line-through' : 'none', opacity: task.status === 'done' ? 0.6 : 1 }}>
          {task.title}
        </h3>
        <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
          <button onClick={() => onEdit(task)} style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: '#6366f1', cursor: 'pointer' }}>Edit</button>
          <button onClick={() => onDelete(task.id)} style={{ background: 'none', border: '1px solid #fee2e2', borderRadius: '6px', padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: '#ef4444', cursor: 'pointer' }}>Delete</button>
        </div>
      </div>

      {task.description && (
        <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem', lineHeight: '1.5' }}>
          {task.description.length > 100 ? task.description.slice(0, 100) + '…' : task.description}
        </p>
      )}

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <select
          value={task.status}
          onChange={e => onStatusChange(task.id, e.target.value)}
          style={{ background: status.bg, color: status.text, border: 'none', borderRadius: '6px', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer' }}
        >
          <option value="todo">📋 To Do</option>
          <option value="in_progress">🔄 In Progress</option>
          <option value="done">✅ Done</option>
        </select>

        <span style={{ fontSize: '0.75rem', color: priority.color, fontWeight: '600' }}>{priority.label}</span>

        {task.dueDate && (
          <span style={{ fontSize: '0.75rem', color: isOverdue ? '#ef4444' : '#64748b', marginLeft: 'auto' }}>
            {isOverdue ? '⚠️ ' : '📅 '}
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
}
