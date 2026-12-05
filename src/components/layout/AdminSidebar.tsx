import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  Sparkles,
  Users,
  Settings,
  Activity,
  ArrowLeft,
} from 'lucide-react';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck },
  { to: '/admin/schedule', label: 'Schedule', icon: CalendarDays },
  { to: '/admin/services', label: 'Services', icon: Sparkles },
  { to: '/admin/staff', label: 'Staff', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
  { to: '/admin/logs', label: 'Activity Logs', icon: Activity },
];

export const AdminSidebar: React.FC = () => {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border-subtle bg-bg-secondary/60 p-6">
      <div className="mb-8">
        <span className="font-editorial text-2xl font-semibold text-text-primary">
          BeautyBliss
        </span>
        <p className="text-xs uppercase tracking-widest text-text-muted mt-0.5">
          Studio Admin
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5">
        {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-accent-primary text-white shadow-xs'
                  : 'text-text-muted hover:bg-bg-primary hover:text-text-primary'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 border-t border-border-subtle pt-4">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-text-muted hover:bg-bg-primary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Customer View
        </Link>
      </div>
    </aside>
  );
};
