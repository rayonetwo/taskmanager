import React from 'react';

const StatCard = ({ icon, label, value, color }) => (
  <div style={{ background: '#fff', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '1rem', borderTop: `3px solid ${color}` }}>
    <div style={{ fontSize: '1.75rem' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>{value}</div>
      <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '500' }}>{label}</div>
    </div>
  </div>
);

export default function StatsBar({ stats }) {
  if (!stats) return null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
      <StatCard icon="📊" label="Total" value={stats.total} color="#6366f1" />
      <StatCard icon="📋" label="To Do" value={stats.todo} color="#f59e0b" />
      <StatCard icon="🔄" label="In Progress" value={stats.in_progress} color="#3b82f6" />
      <StatCard icon="✅" label="Done" value={stats.done} color="#10b981" />
    </div>
  );
}
