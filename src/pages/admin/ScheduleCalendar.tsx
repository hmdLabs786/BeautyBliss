import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { Booking, BookingStatus, DayOfWeek } from '../../types';
import { WalkInBookingModal } from '../../components/admin/WalkInBookingModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import {
  addDaysISO,
  formatPKR,
  formatTime12h,
  getTodayISO,
  minutesToTime,
} from '../../utils/formatters';

const HOURS = Array.from({ length: 11 }, (_, i) => 10 + i); // 10:00 to 20:00

export const ScheduleCalendar: React.FC = () => {
  const { staff, bookings, settings, updateBookingStatus } = useBeautyBliss();
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [walkInConfig, setWalkInConfig] = useState<{
    open: boolean;
    staffId?: string;
    time?: string;
  }>({ open: false });
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const activeStaff = useMemo(() => staff.filter((m) => m.isActive), [staff]);
  const dayOfWeek = new Date(`${selectedDate}T00:00:00`).getDay() as DayOfWeek;
  const studioHours = settings.openingHours[dayOfWeek];
  const dayLabel = new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const dayBookings = useMemo(
    () =>
      bookings.filter(
        (b) => b.date === selectedDate && b.status !== 'cancelled' && b.status !== 'no-show',
      ),
    [bookings, selectedDate],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Schedule Calendar
          </h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-text-muted">
            <span>{dayLabel}</span>
            <Badge variant={studioHours?.isOpen ? 'success' : 'muted'}>
              {studioHours?.isOpen
                ? `Open ${formatTime12h(studioHours.startTime)} – ${formatTime12h(studioHours.endTime)}`
                : 'Studio Closed'}
            </Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedDate(addDaysISO(selectedDate, -1))}
            aria-label="Previous Day"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setSelectedDate(getTodayISO())}>
            Today
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedDate(addDaysISO(selectedDate, 1))}
            aria-label="Next Day"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-full border border-border-subtle bg-white px-3 py-1.5 text-xs text-text-primary"
          />
        </div>
      </div>

      {/* Specialist Day-Column Timeline */}
      <Card className="overflow-x-auto p-0">
        <div className="min-w-[720px]">
          {/* Header Row */}
          <div
            className="grid border-b border-border-subtle bg-bg-secondary/60 text-xs"
            style={{ gridTemplateColumns: `80px repeat(${activeStaff.length}, minmax(150px, 1fr))` }}
          >
            <div className="p-3 font-semibold uppercase tracking-wider text-text-muted">Time</div>
            {activeStaff.map((member) => {
              const shift = member.schedule[dayOfWeek];
              return (
                <div key={member.id} className="border-l border-border-subtle p-3">
                  <p className="font-editorial text-base font-semibold text-text-primary">
                    {member.name}
                  </p>
                  <p className="text-[11px] text-text-muted">
                    {shift?.isOpen
                      ? `${formatTime12h(shift.startTime)} – ${formatTime12h(shift.endTime)}`
                      : 'Day Off'}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Hour Rows */}
          {HOURS.map((hour) => {
            const timeStr = minutesToTime(hour * 60);
            return (
              <div
                key={hour}
                className="grid border-b border-border-subtle last:border-b-0"
                style={{
                  gridTemplateColumns: `80px repeat(${activeStaff.length}, minmax(150px, 1fr))`,
                }}
              >
                <div className="p-3 font-mono text-[11px] text-text-muted">
                  {formatTime12h(timeStr)}
                </div>
                {activeStaff.map((member) => {
                  const shift = member.schedule[dayOfWeek];
                  const isWorking = studioHours?.isOpen && shift?.isOpen;
                  const slotBookings = dayBookings.filter(
                    (b) => b.staffId === member.id && b.startTime.startsWith(`${String(hour).padStart(2, '0')}:`),
                  );

                  return (
                    <div
                      key={member.id}
                      className={`min-h-[64px] border-l border-border-subtle p-1.5 ${
                        !isWorking ? 'bg-bg-secondary/30' : ''
                      }`}
                    >
                      {slotBookings.length > 0 ? (
                        slotBookings.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setSelectedBooking(b)}
                            className={`w-full rounded-xl border p-2 text-left text-[11px] transition-colors cursor-pointer ${
                              b.status === 'completed'
                                ? 'border-accent-subtle/40 bg-accent-subtle/15 text-text-primary'
                                : 'border-accent-primary/40 bg-accent-primary/15 text-text-primary hover:bg-accent-primary/25'
                            }`}
                          >
                            <p className="font-semibold truncate">{b.customerName}</p>
                            <p className="truncate text-text-muted">{b.serviceNameSnapshot}</p>
                          </button>
                        ))
                      ) : isWorking ? (
                        <button
                          type="button"
                          onClick={() =>
                            setWalkInConfig({ open: true, staffId: member.id, time: timeStr })
                          }
                          className="flex h-full w-full items-center justify-center rounded-lg text-transparent hover:bg-bg-secondary/60 hover:text-text-muted transition-colors cursor-pointer"
                          title={`Book ${member.name} at ${formatTime12h(timeStr)}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </Card>

      <WalkInBookingModal
        isOpen={walkInConfig.open}
        onClose={() => setWalkInConfig({ open: false })}
        defaultStaffId={walkInConfig.staffId}
        defaultDate={selectedDate}
        defaultTime={walkInConfig.time}
      />

      <Modal
        isOpen={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        title={`Appointment ${selectedBooking?.referenceCode ?? ''}`}
      >
        {selectedBooking && (
          <div className="space-y-4 text-sm">
            <p>
              <strong>Guest:</strong> {selectedBooking.customerName} ({selectedBooking.customerPhone})
            </p>
            <p>
              <strong>Treatment:</strong> {selectedBooking.serviceNameSnapshot} (
              {formatPKR(selectedBooking.priceSnapshotPKR)})
            </p>
            <p>
              <strong>Time:</strong> {formatTime12h(selectedBooking.startTime)} –{' '}
              {formatTime12h(selectedBooking.endTime)}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs text-text-muted">Update Status:</span>
              <select
                value={selectedBooking.status}
                onChange={(e) => {
                  const next = e.target.value as BookingStatus;
                  updateBookingStatus(selectedBooking.id, next, 'Admin');
                  setSelectedBooking({ ...selectedBooking, status: next });
                }}
                className="rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-xs"
              >
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no-show">No-Show</option>
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
