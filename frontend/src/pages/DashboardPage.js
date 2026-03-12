import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import StatsBar from '../components/StatsBar';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });

  const fetchTasks = useCallback(async () => {
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      const { data } = await taskService.getAll(params);
      setTasks(data.data.tasks);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await taskService.getStats();
      setStats(data.data.stats);
    } catch {}
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);
  useEffect(() => { fetchStats(); }, [fetchStats]);

  const handleSave = async (form) => {
    try {
      if (editTask) {
        await taskService.update(editTask.id, form);
        toast.success('Task updated!');
      } else {
        await taskService.create(form);
        toast.success('Task created!');
      }
      setShowModal(false);
      setEditTask(null);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await taskService.delete(id);
      toast.success('Task deleted');
      fetchTasks();
      fetchStats();
    } catch {
      toast.error('Delete failed');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await taskService.update(id, { status });
      fetchTasks();
      fetchStats();
    } catch {
      toast.error('Update failed');
    }
  };

  const openEdit = (task) => { setEditTask(task); setShowModal(true); };
  const openNew = () => { setEditTask(null); setShowModal(true); };

  const setFilter = (k) => (e) => setFilters({ ...filters, [k]: e.target.value });

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      {/* Header */}
      <header style={{ background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>✅</span>
            <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#1e293b' }}>TaskFlow</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: '#64748b' }}>👋 {user?.username}</span>
            <button onClick={logout} style={{ padding: '0.4rem 1rem', background: 'none', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '0.85rem', color: '#64748b', cursor: 'pointer' }}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <StatsBar stats={stats} />

        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            style={{ flex: 1, minWidth: '180px', padding: '0.625rem 1rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '0.9rem', outline: 'none' }}
            placeholder="🔍 Search tasks…"
            value={filters.search}
            onChange={setFilter('search')}
          />
          <select style={{ padding: '0.625rem 0.875rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '0.875rem', background: '#fff', outline: 'none' }} value={filters.status} onChange={setFilter('status')}>
            <option value="">All Status</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select style={{ padding: '0.625rem 0.875rem', border: '2px solid #e2e8f0', borderRadius: '8px', fontSize: '0.875rem', background: '#fff', outline: 'none' }} value={filters.priority} onChange={setFilter('priority')}>
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button onClick={openNew} style={{ padding: '0.625rem 1.25rem', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            + New Task
          </button>
        </div>

        {/* Task Grid */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div className="spinner" />
          </div>
        ) : tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>No tasks yet</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Click "+ New Task" to get started</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} onEdit={openEdit} onDelete={handleDelete} onStatusChange={handleStatusChange} />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <TaskModal
          task={editTask}
          onClose={() => { setShowModal(false); setEditTask(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
