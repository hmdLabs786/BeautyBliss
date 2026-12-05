import React, { useMemo, useState } from 'react';
import { Eye, Plus, Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { Booking, BookingStatus } from '../../types';
import { WalkInBookingModal } from '../../components/admin/WalkInBookingModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { formatDuration, formatPKR, formatTime12h, getTodayISO } from '../../utils/formatters';

const STATUS_BADGE: Record<BookingStatus, { label: string; variant: 'success' | 'gold' | 'muted' | 'rose' }> = {
  confirmed: { label: 'Confirmed', variant: 'success' },
  completed: { label: 'Completed', variant: 'gold' },
  cancelled: { label: 'Cancelled', variant: 'muted' },
  'no-show': { label: 'No-Show', variant: 'rose' },
};

export const AppointmentsManager: React.FC = () => {
  const { bookings, staff, updateBookingStatus } = useBeautyBliss();
  const today = getTodayISO();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [staffFilter, setStaffFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'upcoming' | 'past'>('all');

  const [walkInOpen, setWalkInOpen] = useState(false);
  const [detailBooking, setDetailBooking] = useState<Booking | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings
      .filter((b) => {
        if (statusFilter !== 'all' && b.status !== statusFilter) return false;
        if (staffFilter !== 'all' && b.staffId !== staffFilter) return false;
        if (dateFilter === 'today' && b.date !== today) return false;
        if (dateFilter === 'upcoming' && b.date <= today) return false;
        if (dateFilter === 'past' && b.date >= today) return false;
        if (q) {
          const matches =
            b.customerName.toLowerCase().includes(q) ||
            b.customerPhone.toLowerCase().includes(q) ||
            b.referenceCode.toLowerCase().includes(q);
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => `${b.date}${b.startTime}`.localeCompare(`${a.date}${a.startTime}`));
  }, [bookings, search, statusFilter, staffFilter, dateFilter, today]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Appointments Manager
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Search, filter, and update studio reservations.
          </p>
        </div>
        <Button onClick={() => setWalkInOpen(true)}>
          <Plus className="h-4 w-4" />
          New Walk-In Booking
        </Button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, phone, or BB-2026-..."
            className="w-full rounded-xl border border-border-subtle bg-white/80 py-2.5 pl-10 pr-4 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
        >
          <option value="all">Status: All</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="no-show">No-Show</option>
        </select>

        <select
          value={staffFilter}
          onChange={(e) => setStaffFilter(e.target.value)}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
        >
          <option value="all">Specialist: All</option>
          {staff.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value as 'all' | 'today' | 'upcoming' | 'past')}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
        >
          <option value="all">Date: All Dates</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </select>
      </div>

      {/* Desktop Table */}
      <Card className="hidden overflow-x-auto p-0 md:block">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border-subtle bg-bg-secondary/60 text-[11px] uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-5 py-3.5">Ref</th>
              <th className="px-5 py-3.5">Date &amp; Time</th>
              <th className="px-5 py-3.5">Guest</th>
              <th className="px-5 py-3.5">Treatment</th>
              <th className="px-5 py-3.5">Specialist</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((b) => (
              <tr key={b.id} className="hover:bg-bg-secondary/30">
                <td className="px-5 py-4 font-mono font-medium text-text-primary">
                  {b.referenceCode}
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-text-primary">{b.date}</p>
                  <p className="text-text-muted">
                    {formatTime12h(b.startTime)} – {formatTime12h(b.endTime)}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-text-primary">{b.customerName}</p>
                  <p className="text-text-muted">{b.customerPhone}</p>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-text-primary">{b.serviceNameSnapshot}</p>
                  <p className="text-text-muted">{formatPKR(b.priceSnapshotPKR)}</p>
                </td>
                <td className="px-5 py-4 text-text-primary">{b.staffNameSnapshot}</td>
                <td className="px-5 py-4">
                  <Badge variant={STATUS_BADGE[b.status].variant}>
                    {STATUS_BADGE[b.status].label}
                  </Badge>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <select
                      value={b.status}
                      onChange={(e) =>
                        updateBookingStatus(b.id, e.target.value as BookingStatus, 'Admin')
                      }
                      aria-label={`Update status for ${b.referenceCode}`}
                      className="rounded-lg border border-border-subtle bg-white px-2 py-1 text-[11px] text-text-primary"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="no-show">No-Show</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setDetailBooking(b)}
                      aria-label={`View details for ${b.referenceCode}`}
                      className="rounded-lg border border-border-subtle p-1.5 text-text-muted hover:text-text-primary cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {filtered.map((b) => (
          <Card key={b.id} className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-text-primary">
                {b.referenceCode}
              </span>
              <Badge variant={STATUS_BADGE[b.status].variant}>
                {STATUS_BADGE[b.status].label}
              </Badge>
            </div>
            <div className="text-xs">
              <p className="font-medium text-text-primary">{b.customerName} · {b.customerPhone}</p>
              <p className="text-text-muted mt-0.5">
                {b.serviceNameSnapshot} ({formatPKR(b.priceSnapshotPKR)})
              </p>
              <p className="text-text-muted mt-0.5">
                {b.date} · {formatTime12h(b.startTime)} · {b.staffNameSnapshot}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle pt-3">
              <select
                value={b.status}
                onChange={(e) =>
                  updateBookingStatus(b.id, e.target.value as BookingStatus, 'Admin')
                }
                className="rounded-lg border border-border-subtle bg-white px-2.5 py-1 text-xs"
              >
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no-show">No-Show</option>
              </select>
              <Button size="sm" variant="ghost" onClick={() => setDetailBooking(b)}>
                Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <WalkInBookingModal isOpen={walkInOpen} onClose={() => setWalkInOpen(false)} />

      <Modal
        isOpen={Boolean(detailBooking)}
        onClose={() => setDetailBooking(null)}
        title={`Booking ${detailBooking?.referenceCode ?? ''}`}
      >
        {detailBooking && (
          <div className="space-y-3 text-sm">
            <p>
              <strong>Guest:</strong> {detailBooking.customerName} ({detailBooking.customerPhone})
            </p>
            <p>
              <strong>Treatment:</strong> {detailBooking.serviceNameSnapshot} (
              {formatDuration(detailBooking.durationSnapshotMinutes)} ·{' '}
              {formatPKR(detailBooking.priceSnapshotPKR)})
            </p>
            <p>
              <strong>Specialist:</strong> {detailBooking.staffNameSnapshot}
            </p>
            <p>
              <strong>Schedule:</strong> {detailBooking.date} ·{' '}
              {formatTime12h(detailBooking.startTime)} – {formatTime12h(detailBooking.endTime)}
            </p>
            {detailBooking.notes && (
              <p className="rounded-xl bg-bg-secondary/60 p-3 text-xs text-text-muted">
                <strong>Notes:</strong> {detailBooking.notes}
              </p>
            )}
            <p className="text-xs text-text-muted">
              Created: {new Date(detailBooking.createdAt).toLocaleString()}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
