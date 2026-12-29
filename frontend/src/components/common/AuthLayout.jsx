import { Link } from 'react-router-dom';
import { ListTodo, Search, Filter, BarChart3, ShieldCheck } from 'lucide-react';

const year = new Date().getFullYear();

const features = [
  { icon: Search, text: 'Quick search across all your tasks' },
  { icon: Filter, text: 'Filter by status and priority' },
  { icon: BarChart3, text: 'Track progress at a glance' },
  { icon: ShieldCheck, text: 'Your data stays private and secure' },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex bg-white">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 flex-col justify-between p-12 text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, white 0%, transparent 40%), radial-gradient(circle at 80% 70%, white 0%, transparent 40%)',
          }}
        />
        <Link to="/" className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
            <ListTodo className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">TaskFlow</span>
        </Link>

        <div className="relative space-y-8">
          <h1 className="text-4xl font-bold leading-tight">
            Organize your work.
            <br />
            <span className="text-indigo-200">Get things done.</span>
          </h1>
          <ul className="space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-indigo-100">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-indigo-200">
          © {year} TaskFlow. Built for focused work.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <div className="lg:hidden flex items-center gap-2 px-6 py-5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <ListTodo className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">TaskFlow</span>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h2>
              <p className="mt-1.5 text-sm text-gray-500">{subtitle}</p>
            </div>
            {children}
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}
