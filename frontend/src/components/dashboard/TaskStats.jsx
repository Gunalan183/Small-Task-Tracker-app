import { useEffect, useState } from 'react';
import { Clock, Loader, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

const STATUS_META = {
  Pending: { icon: Clock, color: 'bg-amber-50 text-amber-700 border-amber-200' },
  'In Progress': { icon: Loader, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  Completed: { icon: CheckCircle2, color: 'bg-green-50 text-green-700 border-green-200' },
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
      {Object.entries(STATUS_META).map(([status, meta]) => {
        const Icon = meta.icon;
        return (
          <div
            key={status}
            className={`flex items-center gap-3 rounded-xl border p-4 ${meta.color}`}
          >
            <Icon className="w-6 h-6" />
            <div>
              <p className="text-2xl font-bold">{stats[status] ?? 0}</p>
              <p className="text-sm font-medium">{status}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
