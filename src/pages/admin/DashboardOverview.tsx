import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { BookingStatus } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatPKR, formatTime12h, getTodayISO } from '../../utils/formatters';

const STATUS_BADGE: Record<BookingStatus, { label: string; variant: 'success' | 'gold' | 'muted' | 'rose' }> = {
  confirmed: { label: 'Confirmed', variant: 'success' },
  completed: { label: 'Completed', variant: 'gold' },
  cancelled: { label: 'Cancelled', variant: 'muted' },
  'no-show': { label: 'No-Show', variant: 'rose' },
};

export const DashboardOverview: React.FC = () => {
  const { bookings, logs, updateBookingStatus } = useBeautyBliss();
  const today = getTodayISO();

  const metrics = useMemo(() => {
    const todayAppts = bookings.filter(
      (b) => b.date === today && (b.status === 'confirmed' || b.status === 'completed'),
    );
    const upcoming = bookings.filter((b) => b.date > today && b.status === 'confirmed');
    const completed = bookings.filter((b) => b.status === 'completed');
    const cancelledOrNoShow = bookings.filter(
      (b) => b.status === 'cancelled' || b.status === 'no-show',
    );
    const sampleRevenue = bookings
      .filter((b) => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + b.priceSnapshotPKR, 0);

    return {
      todayCount: todayAppts.length,
      upcomingCount: upcoming.length,
      completedCount: completed.length,
      cancelledOrNoShowCount: cancelledOrNoShow.length,
      sampleRevenue,
      todayList: [...todayAppts].sort((a, b) => a.startTime.localeCompare(b.startTime)),
      upcomingList: [...upcoming]
        .sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`))
        .slice(0, 4),
    };
  }, [bookings, today]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Executive Overview
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Live studio operations for {today} · Sample Operations Data
          </p>
        </div>
        <Badge variant="muted">
          Cancellations &amp; No-Shows: {metrics.cancelledOrNoShowCount}
        </Badge>
      </div>

      {/* 4 Executive KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Today&apos;s Appointments
            </p>
            <CalendarCheck className="h-4 w-4 text-accent-primary" />
          </div>
          <p className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
            {metrics.todayCount}
          </p>
          <p className="mt-1 text-xs text-text-muted">Confirmed &amp; completed today</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Upcoming Bookings
            </p>
            <Clock className="h-4 w-4 text-accent-subtle" />
          </div>
          <p className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
            {metrics.upcomingCount}
          </p>
          <p className="mt-1 text-xs text-text-muted">Scheduled after today</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Completed Rituals
            </p>
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          </div>
          <p className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
            {metrics.completedCount}
          </p>
          <p className="mt-1 text-xs text-text-muted">All-time sample total</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Sample Revenue (PKR)
            </p>
            <TrendingUp className="h-4 w-4 text-accent-primary" />
          </div>
          <p className="mt-3 font-editorial text-3xl font-semibold text-text-primary">
            {formatPKR(metrics.sampleRevenue)}
          </p>
          <p className="mt-1 text-xs text-text-muted">Confirmed + completed (demo)</p>
        </Card>
      </div>

      {/* Today's Schedule Feed */}
      <Card>
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <h2 className="font-editorial text-2xl font-semibold text-text-primary">
            Today&apos;s Schedule Feed
          </h2>
          <Link
            to="/admin/appointments"
            className="text-xs font-medium text-accent-primary-hover hover:underline"
          >
            Manage all →
          </Link>
        </div>

        {metrics.todayList.length === 0 ? (
          <p className="py-8 text-center text-sm text-text-muted">
            No active appointments scheduled for today.
          </p>
        ) : (
          <div className="divide-y divide-border-subtle">
            {metrics.todayList.map((b) => (
              <div
                key={b.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-text-primary">
                      {formatTime12h(b.startTime)} – {formatTime12h(b.endTime)}
                    </span>
                    <Badge variant={STATUS_BADGE[b.status].variant}>
                      {STATUS_BADGE[b.status].label}
                    </Badge>
                    <span className="text-xs text-text-muted">{b.referenceCode}</span>
                  </div>
                  <p className="text-sm font-medium text-text-primary">
                    {b.customerName}{' '}
                    <span className="font-normal text-text-muted">({b.customerPhone})</span>
                  </p>
                  <p className="text-xs text-text-muted">
                    {b.serviceNameSnapshot} · with {b.staffNameSnapshot}
                  </p>
                </div>

                {b.status === 'confirmed' && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => updateBookingStatus(b.id, 'completed', 'Admin')}
                    >
                      Mark Completed
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-700 hover:bg-red-50"
                      onClick={() => updateBookingStatus(b.id, 'cancelled', 'Admin')}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Upcoming + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <h2 className="font-editorial text-xl font-semibold text-text-primary">
              Upcoming Appointments
            </h2>
            <Link
              to="/admin/schedule"
              className="text-xs font-medium text-accent-primary-hover hover:underline"
            >
              View calendar →
            </Link>
          </div>
          {metrics.upcomingList.length === 0 ? (
            <p className="py-6 text-xs text-text-muted">No upcoming appointments.</p>
          ) : (
            <div className="divide-y divide-border-subtle">
              {metrics.upcomingList.map((b) => (
                <div key={b.id} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <p className="font-medium text-text-primary">{b.customerName}</p>
                    <p className="text-text-muted">
                      {b.serviceNameSnapshot} · {b.staffNameSnapshot}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-text-primary">{b.date}</p>
                    <p className="text-text-muted">{formatTime12h(b.startTime)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <h2 className="font-editorial text-xl font-semibold text-text-primary">
              Recent Activity
            </h2>
            <Link
              to="/admin/logs"
              className="text-xs font-medium text-accent-primary-hover hover:underline"
            >
              Full log →
            </Link>
          </div>
          <div className="divide-y divide-border-subtle">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="py-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-text-primary">{log.action}</span>
                  <Badge variant="muted" className="text-[10px]">
                    {log.actor}
                  </Badge>
                </div>
                <p className="mt-1 text-text-muted">{log.details}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
