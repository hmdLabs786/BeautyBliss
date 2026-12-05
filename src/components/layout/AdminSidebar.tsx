import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  CalendarDays,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { getTodayISO } from '../../utils/formatters';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export const AdminSidebar: React.FC = () => {
  const { bookings, resetDemoData } = useBeautyBliss();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const today = getTodayISO();
  const todayConfirmedCount = bookings.filter(
    (b) => b.date === today && b.status === 'confirmed',
  ).length;

  const navLinks = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    {
      to: '/admin/appointments',
      label: 'Appointments',
      icon: CalendarCheck,
      badge: todayConfirmedCount > 0 ? todayConfirmedCount : undefined,
    },
    { to: '/admin/schedule', label: 'Schedule Calendar', icon: CalendarDays },
    { to: '/admin/services', label: 'Services Catalog', icon: Sparkles },
    { to: '/admin/staff', label: 'Specialists & Hours', icon: Users },
    { to: '/admin/settings', label: 'Studio Settings', icon: Settings },
    { to: '/admin/logs', label: 'Activity Log', icon: Activity },
  ];

  const handleConfirmReset = () => {
    resetDemoData();
    setResetModalOpen(false);
  };

  const renderNavContent = (onNavigate?: () => void) => (
    <>
      <div className="mb-6">
        <span className="font-editorial text-2xl font-semibold text-text-primary">
          BeautyBliss
        </span>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent-subtle">
          Studio Admin
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Admin Navigation">
        {navLinks.map(({ to, label, icon: Icon, end, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-accent-primary text-white shadow-xs'
                  : 'text-text-muted hover:bg-bg-primary hover:text-text-primary'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </span>
            {badge !== undefined && (
              <span className="rounded-full bg-bg-primary/90 px-2 py-0.5 text-[11px] font-semibold text-text-primary">
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 space-y-2 border-t border-border-subtle pt-4">
        <p className="px-2 text-[10px] uppercase tracking-wider text-text-muted">
          Sample Operations Data — Portfolio Demo
        </p>
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-text-muted hover:bg-bg-primary hover:text-text-primary transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
        <Link
          to="/"
          className="flex items-center justify-between rounded-xl bg-bg-primary px-3.5 py-2 text-xs font-medium text-text-primary hover:border-accent-primary border border-border-subtle transition-colors"
        >
          <span>View Live Website</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-accent-primary" />
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border-subtle bg-bg-secondary/60 p-6">
        {renderNavContent()}
      </aside>

      {/* Mobile Top Bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-border-subtle bg-bg-primary/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
            className="rounded-lg border border-border-subtle p-1.5 text-text-primary cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-editorial text-xl font-semibold text-text-primary">
            BeautyBliss Admin
          </span>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-bg-secondary/70 px-3 py-1 text-xs font-medium text-text-primary"
        >
          Live Site
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Mobile Slide-out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-text-primary/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col bg-bg-secondary p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close admin menu"
              className="absolute right-4 top-4 rounded-full p-1.5 text-text-muted hover:bg-bg-primary cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            {renderNavContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Reset Demo Data Confirmation Modal */}
      <Modal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Reset Demo Data"
      >
        <p className="text-sm text-text-muted">
          This will restore all services, specialists, studio settings, and sample bookings back to
          their initial portfolio showcase state. Any custom changes will be cleared.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setResetModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirmReset}>Confirm Reset</Button>
        </div>
      </Modal>
    </>
  );
};
