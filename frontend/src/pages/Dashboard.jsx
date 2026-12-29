import { useCallback, useEffect, useState } from 'react';
import { Plus, Inbox, Search, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Sidebar from '../components/layout/Sidebar';
import TaskStats from '../components/dashboard/TaskStats';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskItem from '../components/tasks/TaskItem';
import TaskForm from '../components/tasks/TaskForm';
import Pagination from '../components/tasks/Pagination';

const defaultFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc',
};

const PAGE_SIZE = 10;

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState(defaultFilters);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: PAGE_SIZE };
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const res = await api.get('/tasks', { params });
      setTasks(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      if (err.response?.status === 401) return;
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = setTimeout(fetchTasks, filters.search ? 400 : 0);
    return () => clearTimeout(timer);
  }, [fetchTasks, filters.search]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSaved = () => {
    fetchTasks();
    setRefreshKey((k) => k + 1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      handleSaved();
    } catch {
      setError('Failed to delete task');
    }
  };

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-sm text-gray-500">{today}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-gray-900">{greeting}, {user?.name?.split(' ')[0]}</p>
                <p className="text-xs text-gray-500">{pagination?.totalTasks ?? 0} total tasks</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-6xl w-full mx-auto space-y-6">
          <div className="flex items-end justify-between animate-fade-up">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                {greeting}, {user?.name?.split(' ')[0]}
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Here's what's on your plate today.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Task</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>

          <TaskStats refreshKey={refreshKey} />

          <section
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4 animate-fade-up"
            style={{ animationDelay: '150ms' }}
          >
            <div className="flex items-center gap-2 text-gray-700">
              <Search className="w-4 h-4 text-gray-400" />
              <h2 className="text-sm font-semibold">Tasks</h2>
            </div>
            <TaskFilters filters={filters} onChange={handleFiltersChange} />

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
                {error}
              </div>
            )}

            {loading ? (
              <div className="py-12 space-y-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-20 rounded-xl bg-gray-100 animate-pulse"
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            ) : tasks.length === 0 ? (
              <div className="py-14 text-center animate-fade-in">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-indigo-50 flex items-center justify-center">
                  <Inbox className="w-7 h-7 text-indigo-300" />
                </div>
                <p className="font-medium text-gray-700">No tasks found</p>
                <p className="text-sm text-gray-400 mt-1">
                  {filters.search || filters.status || filters.priority
                    ? 'Try adjusting your filters'
                    : 'Create your first task to get started'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map((task, i) => (
                  <div
                    key={task._id}
                    className="task-enter"
                    style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                  >
                    <TaskItem task={task} onEdit={openEdit} onDelete={handleDelete} />
                  </div>
                ))}
              </div>
            )}

            <Pagination pagination={pagination} onPageChange={setPage} />
          </section>
        </main>
      </div>

      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={handleSaved}
        editingTask={editingTask}
      />
    </div>
  );
}
