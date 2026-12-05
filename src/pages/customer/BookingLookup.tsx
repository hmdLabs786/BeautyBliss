import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Calendar, Clock, MapPin, Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { DEMO_LOOKUP_SAMPLES } from '../../data/mockData';
import type { BookingStatus } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Tilt3DCard } from '../../components/ui/MotionPrimitives';
import { formatPKR, formatTime12h, getTodayISO, normalizePKPhone } from '../../utils/formatters';

const STATUS_BADGE: Record<BookingStatus, { label: string; variant: 'success' | 'gold' | 'muted' | 'rose' }> = {
  confirmed: { label: 'Confirmed', variant: 'success' },
  completed: { label: 'Completed', variant: 'gold' },
  cancelled: { label: 'Cancelled', variant: 'muted' },
  'no-show': { label: 'No-Show', variant: 'rose' },
};

export const BookingLookup: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { bookings, settings, updateBookingStatus } = useBeautyBliss();

  const [refInput, setRefInput] = useState(searchParams.get('ref') || '');
  const [phoneInput, setPhoneInput] = useState(searchParams.get('phone') || '');
  const [searched, setSearched] = useState(false);
  const [matchedId, setMatchedId] = useState<string | null>(null);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const performLookup = (refVal: string, phoneVal: string) => {
    const cleanRef = refVal.trim().toLowerCase();
    const cleanPhone = normalizePKPhone(phoneVal);
    const found = bookings.find(
      (b) =>
        b.referenceCode.toLowerCase() === cleanRef &&
        normalizePKPhone(b.customerPhone) === cleanPhone,
    );
    setMatchedId(found ? found.id : null);
    setSearched(true);
  };

  useEffect(() => {
    const qRef = searchParams.get('ref');
    const qPhone = searchParams.get('phone');
    if (qRef && qPhone) {
      performLookup(qRef, qPhone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const matchedBooking = matchedId ? bookings.find((b) => b.id === matchedId) ?? null : null;
  const canCancel =
    matchedBooking &&
    matchedBooking.status === 'confirmed' &&
    matchedBooking.date >= getTodayISO();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(refInput, phoneInput);
  };

  const handleQuickSample = (refCode: string, phone: string) => {
    setRefInput(refCode);
    setPhoneInput(phone);
    performLookup(refCode, phone);
  };

  const handleConfirmCancel = () => {
    if (!matchedBooking) return;
    updateBookingStatus(matchedBooking.id, 'cancelled', 'Customer');
    setCancelModalOpen(false);
  };

  return (
    <div className="bg-alabaster-glow min-h-screen pb-20">
      {/* Dark Aurelia Header */}
      <section className="bg-[#0D0A0C] py-14 text-bg-primary">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <p className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-accent-subtle">
            Guest Concierge
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-bg-primary">
            Find Your <span className="italic text-aurelia-gold">Reservation</span>
          </h1>
          <p className="mt-2 text-sm text-bg-primary/70">
            Enter your booking reference and mobile number to view your VIP pass.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-5 py-10">
        {/* Demo Quick-Fill */}
        <div className="glass-light rounded-2xl p-4">
          <p className="font-syne text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Try Demo Sample Bookings
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {DEMO_LOOKUP_SAMPLES.map((sample) => (
              <button
                key={sample.referenceCode}
                type="button"
                onClick={() => handleQuickSample(sample.referenceCode, sample.phone)}
                className="rounded-full border border-border-subtle bg-white px-3 py-1.5 text-xs text-text-primary hover:border-accent-primary transition-colors cursor-pointer"
              >
                {sample.label} ({sample.referenceCode})
              </button>
            ))}
          </div>
        </div>

        {/* Lookup Form */}
        <div className="glass-light mt-6 rounded-3xl p-6">
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Booking Reference"
              placeholder="e.g. BB-2026-1042"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              required
            />
            <Input
              label="Mobile Number"
              placeholder="0300-8214490"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              required
            />
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full min-h-[46px]">
                <Search className="h-4 w-4" />
                Retrieve Reservation
              </Button>
            </div>
          </form>
        </div>

        {/* Not Found */}
        {searched && !matchedBooking && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>
              No reservation matched that reference code and phone number. Please double-check or
              try one of the demo samples above.
            </span>
          </div>
        )}

        {/* 3D VIP Reservation Pass */}
        {matchedBooking && (
          <Tilt3DCard className="glass-dark mt-8 space-y-5 rounded-3xl p-7 text-bg-primary">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-accent-subtle/20 pb-4">
              <div>
                <p className="font-syne text-[10px] font-bold uppercase tracking-[0.22em] text-accent-subtle">
                  VIP Reservation Pass
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-bg-primary">
                  {matchedBooking.referenceCode}
                </p>
              </div>
              <Badge variant={STATUS_BADGE[matchedBooking.status].variant}>
                {STATUS_BADGE[matchedBooking.status].label}
              </Badge>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-bg-primary/65">Treatment</span>
                <span className="font-medium text-bg-primary">
                  {matchedBooking.serviceNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-bg-primary/65">Specialist</span>
                <span className="font-medium text-bg-primary">
                  {matchedBooking.staffNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-1.5 text-bg-primary/65">
                  <Calendar className="h-3.5 w-3.5 text-accent-subtle" /> Date
                </span>
                <span className="font-medium text-bg-primary">{matchedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-1.5 text-bg-primary/65">
                  <Clock className="h-3.5 w-3.5 text-accent-subtle" /> Time
                </span>
                <span className="font-medium text-bg-primary">
                  {formatTime12h(matchedBooking.startTime)} – {formatTime12h(matchedBooking.endTime)}
                </span>
              </div>
              <div className="flex justify-between border-t border-accent-subtle/20 pt-3">
                <span className="font-medium text-bg-primary">Total</span>
                <span className="font-syne text-lg font-bold text-accent-subtle">
                  {formatPKR(matchedBooking.priceSnapshotPKR)}
                </span>
              </div>
              {matchedBooking.notes && (
                <p className="rounded-xl bg-white/5 p-3 text-xs text-bg-primary/75">
                  <strong>Notes:</strong> {matchedBooking.notes}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 border-t border-accent-subtle/20 pt-4 text-xs text-bg-primary/65">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-subtle" />
              <div>
                <p className="font-medium text-bg-primary">{settings.address}</p>
                <p className="mt-0.5">{settings.cancellationPolicy}</p>
              </div>
            </div>

            {canCancel && (
              <div className="pt-2">
                <Button
                  variant="outline"
                  className="w-full border-red-400/40 text-red-300 hover:bg-red-950/50"
                  onClick={() => setCancelModalOpen(true)}
                >
                  Cancel Appointment
                </Button>
              </div>
            )}
          </Tilt3DCard>
        )}
      </div>

      <Modal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        title="Cancel Appointment"
      >
        <p className="text-sm text-text-muted">
          Are you sure you want to cancel reservation{' '}
          <strong className="text-text-primary">{matchedBooking?.referenceCode}</strong>? This
          will immediately release your reserved time slot.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setCancelModalOpen(false)}>
            Keep Appointment
          </Button>
          <Button className="bg-red-600 hover:bg-red-700" onClick={handleConfirmCancel}>
            Confirm Cancellation
          </Button>
        </div>
      </Modal>
    </div>
  );
};
