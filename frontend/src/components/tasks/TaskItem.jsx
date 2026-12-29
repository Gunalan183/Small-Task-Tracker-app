import { Pencil, Trash2, Calendar } from 'lucide-react';

const STATUS_STYLES = {
  Pending: 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Completed: 'bg-green-100 text-green-800',
};

const PRIORITY_STYLES = {
  Low: 'bg-gray-100 text-gray-700',
  Medium: 'bg-orange-100 text-orange-800',
  High: 'bg-red-100 text-red-800',
};

const ACCENT = {
  Pending: 'border-l-amber-400',
  'In Progress': 'border-l-blue-400',
  Completed: 'border-l-green-400',
};

export default function TaskItem({ task, onEdit, onDelete }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : null;

  return (
    <div
      className={`group bg-white border border-gray-200 border-l-4 ${ACCENT[task.status]} rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold text-gray-900 truncate">{task.title}</h3>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLES[task.status]}`}>
            {task.status}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        {task.description && (
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">{task.description}</p>
        )}
        {due && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-400">
            <Calendar className="w-3.5 h-3.5" /> Due {due}
          </p>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          aria-label="Edit task"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          aria-label="Delete task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
