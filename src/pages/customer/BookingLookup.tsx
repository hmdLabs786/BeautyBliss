import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Calendar, Clock, MapPin, Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { DEMO_LOOKUP_SAMPLES } from '../../data/mockData';
import type { BookingStatus } from '../../types';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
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
    <PageWrapper>
      <div className="mx-auto max-w-2xl">
        <div className="border-b border-border-subtle pb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
            Guest Concierge
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-text-primary">
            Find Your Booking
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Enter your booking reference and mobile number to view or manage your reservation.
          </p>
        </div>

        {/* Demo Quick-Fill */}
        <div className="mt-6 rounded-2xl border border-border-subtle bg-bg-secondary/50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Try Demo Sample Bookings
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {DEMO_LOOKUP_SAMPLES.map((sample) => (
              <button
                key={sample.referenceCode}
                type="button"
                onClick={() => handleQuickSample(sample.referenceCode, sample.phone)}
                className="rounded-full border border-border-subtle bg-white px-3 py-1 text-xs text-text-primary hover:border-accent-primary transition-colors cursor-pointer"
              >
                {sample.label} ({sample.referenceCode})
              </button>
            ))}
          </div>
        </div>

        {/* Lookup Form */}
        <Card className="mt-6">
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
              <Button type="submit" className="w-full">
                <Search className="h-4 w-4" />
                Retrieve Reservation
              </Button>
            </div>
          </form>
        </Card>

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

        {/* Appointment Pass */}
        {matchedBooking && (
          <Card className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted">Reference</p>
                <p className="font-mono text-base font-semibold text-text-primary">
                  {matchedBooking.referenceCode}
                </p>
              </div>
              <Badge variant={STATUS_BADGE[matchedBooking.status].variant}>
                {STATUS_BADGE[matchedBooking.status].label}
              </Badge>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Treatment</span>
                <span className="font-medium text-text-primary">
                  {matchedBooking.serviceNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Specialist</span>
                <span className="font-medium text-text-primary">
                  {matchedBooking.staffNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-1.5 text-text-muted">
                  <Calendar className="h-3.5 w-3.5" /> Date
                </span>
                <span className="font-medium text-text-primary">{matchedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="inline-flex items-center gap-1.5 text-text-muted">
                  <Clock className="h-3.5 w-3.5" /> Time
                </span>
                <span className="font-medium text-text-primary">
                  {formatTime12h(matchedBooking.startTime)} – {formatTime12h(matchedBooking.endTime)}
                </span>
              </div>
              <div className="flex justify-between border-t border-border-subtle pt-3">
                <span className="font-medium text-text-primary">Total</span>
                <span className="font-semibold text-text-primary">
                  {formatPKR(matchedBooking.priceSnapshotPKR)}
                </span>
              </div>
              {matchedBooking.notes && (
                <p className="rounded-xl bg-bg-secondary/50 p-3 text-xs text-text-muted">
                  <strong>Notes:</strong> {matchedBooking.notes}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 border-t border-border-subtle pt-4 text-xs text-text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-subtle" />
              <div>
                <p className="font-medium text-text-primary">{settings.address}</p>
                <p className="mt-0.5">{settings.cancellationPolicy}</p>
              </div>
            </div>

            {canCancel && (
              <div className="pt-2">
                <Button
                  variant="outline"
                  className="w-full border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300"
                  onClick={() => setCancelModalOpen(true)}
                >
                  Cancel Appointment
                </Button>
              </div>
            )}
          </Card>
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
          <Button
            className="bg-red-600 hover:bg-red-700"
            onClick={handleConfirmCancel}
          >
            Confirm Cancellation
          </Button>
        </div>
      </Modal>
    </PageWrapper>
  );
};
