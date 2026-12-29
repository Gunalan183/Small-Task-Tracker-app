import { useEffect, useState } from 'react';
import { Clock, Loader, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

const STATUS_META = {
  Pending: {
    icon: Clock,
    card: 'bg-amber-50 border-amber-200 text-amber-700',
    iconBg: 'bg-amber-100',
  },
  'In Progress': {
    icon: Loader,
    card: 'bg-blue-50 border-blue-200 text-blue-700',
    iconBg: 'bg-blue-100',
  },
  Completed: {
    icon: CheckCircle2,
    card: 'bg-green-50 border-green-200 text-green-700',
    iconBg: 'bg-green-100',
  },
};

export default function TaskStats({ refreshKey }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api
      .get('/tasks/stats')
      .then((res) => setStats(res.data.data))
      .catch(() => setStats(null));
  }, [refreshKey]);

  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Object.entries(STATUS_META).map(([status, meta], i) => {
        const Icon = meta.icon;
        return (
          <div
            key={status}
            className={`flex items-center gap-4 rounded-2xl border p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 animate-fade-up ${meta.card}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={`w-11 h-11 rounded-xl ${meta.iconBg} flex items-center justify-center shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-3xl font-bold leading-none">{stats[status] ?? 0}</p>
              <p className="text-sm font-medium mt-1 opacity-80">{status}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
