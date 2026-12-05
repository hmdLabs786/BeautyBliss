import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Sparkles,
  User,
} from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { getAvailableSlotsForSelection } from '../../services/bookingService';
import type { Booking } from '../../types';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import {
  addDaysISO,
  formatDuration,
  formatPKR,
  formatTime12h,
  getTodayISO,
  isValidPKPhone,
  timeToMinutes,
} from '../../utils/formatters';

const STEPS = [
  { num: 1, label: 'Treatment' },
  { num: 2, label: 'Specialist' },
  { num: 3, label: 'Date & Time' },
  { num: 4, label: 'Your Details' },
  { num: 5, label: 'Confirm' },
];

export const BookAppointment: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { services, staff, bookings, settings, createBooking } = useBeautyBliss();

  const activeServices = useMemo(() => services.filter((s) => s.isActive), [services]);
  const today = getTodayISO();
  const maxDate = addDaysISO(today, settings.advanceBookingDays);

  const initialServiceId = searchParams.get('serviceId') || '';
  const initialStaffId = searchParams.get('staffId') || 'any';

  const validInitialService = activeServices.find((s) => s.id === initialServiceId);
  const validInitialStaff = staff.find(
    (m) =>
      m.isActive &&
      m.id === initialStaffId &&
      (!validInitialService || m.serviceIds.includes(validInitialService.id)),
  );

  const [step, setStep] = useState<number>(validInitialService ? 2 : 1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    validInitialService ? validInitialService.id : '',
  );
  const [selectedStaffId, setSelectedStaffId] = useState<string>(
    validInitialStaff ? validInitialStaff.id : 'any',
  );
  const [compatibilityNotice, setCompatibilityNotice] = useState<string>(
    initialServiceId && initialStaffId !== 'any' && validInitialService && !validInitialStaff
      ? 'The pre-selected specialist does not perform this treatment. Switched to Any Available Specialist.'
      : '',
  );

  const [selectedDate, setSelectedDate] = useState<string>(today);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [bookingError, setBookingError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const selectedService = activeServices.find((s) => s.id === selectedServiceId);

  const qualifiedStaff = useMemo(() => {
    if (!selectedService) return [];
    return staff.filter((m) => m.isActive && m.serviceIds.includes(selectedService.id));
  }, [staff, selectedService]);

  const availableSlots = useMemo(() => {
    if (!selectedService || !selectedDate) return [];
    return getAvailableSlotsForSelection(
      selectedService,
      selectedStaffId,
      selectedDate,
      staff,
      bookings,
      settings,
    );
  }, [selectedService, selectedStaffId, selectedDate, staff, bookings, settings]);

  const groupedSlots = useMemo(() => {
    const morning: string[] = [];
    const afternoon: string[] = [];
    const evening: string[] = [];

    availableSlots.forEach((slot) => {
      const mins = timeToMinutes(slot);
      if (mins < 12 * 60) morning.push(slot);
      else if (mins < 17 * 60) afternoon.push(slot);
      else evening.push(slot);
    });

    return { morning, afternoon, evening };
  }, [availableSlots]);

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedTime('');
    setBookingError('');
    if (selectedStaffId !== 'any') {
      const member = staff.find((m) => m.id === selectedStaffId);
      if (!member || !member.serviceIds.includes(serviceId)) {
        setSelectedStaffId('any');
        setCompatibilityNotice(
          'Specialist selection was reset to Any Available for this treatment.',
        );
      } else {
        setCompatibilityNotice('');
      }
    } else {
      setCompatibilityNotice('');
    }
    setStep(2);
  };

  const handleGuestDetailsNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidPKPhone(customerPhone)) {
      setFormError('Please enter a valid Pakistani mobile number (e.g. 0300-1234567).');
      return;
    }
    setFormError('');
    setStep(5);
  };

  const handleConfirmBooking = () => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    setBookingError('');

    const result = createBooking({
      serviceId: selectedService.id,
      staffId: selectedStaffId,
      date: selectedDate,
      startTime: selectedTime,
      customerName,
      customerPhone,
      notes,
    });

    if (!result.ok) {
      setBookingError(result.error);
      setSelectedTime('');
      setStep(3);
      return;
    }

    setConfirmedBooking(result.booking);
  };

  const handleCopyRef = () => {
    if (!confirmedBooking) return;
    navigator.clipboard?.writeText(confirmedBooking.referenceCode);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const resetBookingFlow = () => {
    setConfirmedBooking(null);
    setStep(1);
    setSelectedServiceId('');
    setSelectedStaffId('any');
    setSelectedDate(today);
    setSelectedTime('');
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    setFormError('');
    setBookingError('');
  };

  // Confirmation Receipt View
  if (confirmedBooking) {
    const waDigits = settings.whatsappNumber.replace(/\D/g, '');
    const waText = encodeURIComponent(
      `Hello BeautyBliss! I just booked ${confirmedBooking.serviceNameSnapshot} (Ref: ${confirmedBooking.referenceCode}) on ${confirmedBooking.date} at ${formatTime12h(confirmedBooking.startTime)}.`,
    );

    return (
      <PageWrapper>
        <div className="mx-auto max-w-2xl">
          <Card className="p-8 sm:p-10">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent-subtle">
                Reservation Confirmed
              </p>
              <h1 className="mt-1 font-editorial text-4xl font-semibold text-text-primary">
                We Look Forward to Welcoming You
              </h1>

              <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border-subtle bg-bg-secondary/70 px-5 py-2">
                <span className="text-xs uppercase tracking-wider text-text-muted">Reference</span>
                <span className="font-mono text-sm font-semibold text-text-primary">
                  {confirmedBooking.referenceCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyRef}
                  aria-label="Copy booking reference"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-text-primary hover:bg-bg-primary cursor-pointer"
                >
                  {copiedRef ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {copiedRef ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-y border-border-subtle py-6 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Treatment</span>
                <span className="font-medium text-text-primary">
                  {confirmedBooking.serviceNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Specialist</span>
                <span className="font-medium text-text-primary">
                  {confirmedBooking.staffNameSnapshot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Date &amp; Time</span>
                <span className="font-medium text-text-primary">
                  {confirmedBooking.date} · {formatTime12h(confirmedBooking.startTime)} –{' '}
                  {formatTime12h(confirmedBooking.endTime)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Guest</span>
                <span className="font-medium text-text-primary">
                  {confirmedBooking.customerName} ({confirmedBooking.customerPhone})
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border-subtle">
                <span className="font-medium text-text-primary">Total</span>
                <span className="font-semibold text-text-primary">
                  {formatPKR(confirmedBooking.priceSnapshotPKR)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-text-muted">{settings.address}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                to={`/lookup?ref=${encodeURIComponent(confirmedBooking.referenceCode)}&phone=${encodeURIComponent(confirmedBooking.customerPhone)}`}
              >
                <Button variant="outline" className="w-full sm:w-auto">
                  View in Booking Lookup
                </Button>
              </Link>
              <a
                href={`https://wa.me/${waDigits}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" className="w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4 text-accent-primary" />
                  Share on WhatsApp
                </Button>
              </a>
              <Button onClick={resetBookingFlow} className="w-full sm:w-auto">
                Book Another
              </Button>
            </div>
          </Card>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="border-b border-border-subtle pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
          Concierge Reservation
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-text-primary">
          Book Your Appointment
        </h1>

        {/* Step Indicator */}
        <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-4">
          {STEPS.map((s) => {
            const isActive = step === s.num;
            const isDone = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                disabled={!isDone}
                onClick={() => isDone && setStep(s.num)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-accent-primary text-white'
                    : isDone
                      ? 'bg-bg-secondary text-text-primary hover:bg-border-subtle cursor-pointer'
                      : 'border border-border-subtle text-text-muted opacity-60 cursor-default'
                }`}
              >
                <span>{s.num}.</span>
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {compatibilityNotice && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-accent-subtle/40 bg-accent-subtle/10 px-4 py-3 text-xs text-text-primary">
          <AlertCircle className="h-4 w-4 shrink-0 text-accent-subtle" />
          <span>{compatibilityNotice}</span>
        </div>
      )}

      {bookingError && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{bookingError}</span>
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Main Step Content */}
        <div className="lg:col-span-8">
          {/* STEP 1: Select Treatment */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                1. Select Your Treatment
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {activeServices.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    className={`flex flex-col rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                      selectedServiceId === service.id
                        ? 'border-accent-primary bg-accent-primary/5'
                        : 'border-border-subtle bg-white/70 hover:border-accent-primary/50'
                    }`}
                  >
                    <Badge variant="muted" className="w-fit text-[10px]">
                      {service.category}
                    </Badge>
                    <h3 className="mt-2 font-editorial text-xl font-semibold text-text-primary">
                      {service.name}
                    </h3>
                    <p className="mt-1 flex-1 text-xs text-text-muted">{service.shortDescription}</p>
                    <div className="mt-4 flex w-full items-center justify-between border-t border-border-subtle pt-3 text-xs">
                      <span className="font-semibold text-text-primary">
                        {formatPKR(service.pricePKR)}
                      </span>
                      <span className="text-text-muted">
                        {formatDuration(service.durationMinutes)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Choose Specialist */}
          {step === 2 && selectedService && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                2. Choose Your Specialist
              </h2>

              <button
                type="button"
                onClick={() => {
                  setSelectedStaffId('any');
                  setSelectedTime('');
                  setStep(3);
                }}
                className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                  selectedStaffId === 'any'
                    ? 'border-accent-primary bg-accent-primary/5'
                    : 'border-border-subtle bg-white/70 hover:border-accent-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bg-secondary text-accent-subtle">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-editorial text-xl font-semibold text-text-primary">
                        Any Available Specialist
                      </span>
                      <Badge variant="gold" className="text-[10px]">
                        Recommended
                      </Badge>
                    </div>
                    <p className="text-xs text-text-muted">
                      Fastest availability — we automatically pair you with a qualified artisan.
                    </p>
                  </div>
                </div>
              </button>

              <div className="grid gap-4 sm:grid-cols-2">
                {qualifiedStaff.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      setSelectedStaffId(member.id);
                      setSelectedTime('');
                      setStep(3);
                    }}
                    className={`flex flex-col rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                      selectedStaffId === member.id
                        ? 'border-accent-primary bg-accent-primary/5'
                        : 'border-border-subtle bg-white/70 hover:border-accent-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-secondary text-text-primary">
                        <User className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-editorial text-lg font-semibold text-text-primary">
                          {member.name}
                        </h3>
                        <p className="text-[11px] text-accent-primary-hover">{member.role}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-text-muted">
                      {member.experienceYears} yrs experience · {member.specialties.join(', ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Date & Time Slot */}
          {step === 3 && selectedService && (
            <div className="space-y-6">
              <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                3. Select Date &amp; Time
              </h2>

              <div className="max-w-xs">
                <Input
                  type="date"
                  label="Preferred Date"
                  min={today}
                  max={maxDate}
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTime('');
                  }}
                />
              </div>

              {availableSlots.length === 0 ? (
                <Card className="bg-bg-secondary/40 text-center">
                  <Calendar className="mx-auto h-6 w-6 text-text-muted" />
                  <p className="mt-2 font-editorial text-xl font-semibold text-text-primary">
                    No Available Slots on This Date
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    The studio or selected specialist may be closed on this day. Please choose
                    another date.
                  </p>
                </Card>
              ) : (
                <div className="space-y-5">
                  {(
                    [
                      { label: 'Morning', slots: groupedSlots.morning },
                      { label: 'Afternoon', slots: groupedSlots.afternoon },
                      { label: 'Evening', slots: groupedSlots.evening },
                    ] as const
                  ).map(
                    (group) =>
                      group.slots.length > 0 && (
                        <div key={group.label}>
                          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-text-muted">
                            {group.label}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {group.slots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => {
                                  setSelectedTime(slot);
                                  setStep(4);
                                }}
                                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                                  selectedTime === slot
                                    ? 'border-accent-primary bg-accent-primary text-white'
                                    : 'border-border-subtle bg-white/80 text-text-primary hover:border-accent-primary'
                                }`}
                              >
                                {formatTime12h(slot)}
                              </button>
                            ))}
                          </div>
                        </div>
                      ),
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Guest Details */}
          {step === 4 && (
            <form onSubmit={handleGuestDetailsNext} className="space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                4. Guest Details
              </h2>

              <Input
                label="Full Name"
                placeholder="e.g. Hira Tariq"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />

              <Input
                label="Pakistani Mobile Number"
                placeholder="0300-1234567"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-notes"
                  className="text-xs font-medium uppercase tracking-wider text-text-muted"
                >
                  Preferences or Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Skin sensitivities, bridal consultation notes, etc."
                  className="w-full rounded-xl border border-border-subtle bg-white/80 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
                />
              </div>

              {formError && <p className="text-xs text-red-600">{formError}</p>}

              <p className="rounded-xl border border-border-subtle bg-bg-secondary/50 p-3 text-xs text-text-muted">
                <strong>Cancellation Policy:</strong> {settings.cancellationPolicy}
              </p>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => setStep(3)}>
                  Back
                </Button>
                <Button type="submit">Review Reservation</Button>
              </div>
            </form>
          )}

          {/* STEP 5: Review & Confirm */}
          {step === 5 && selectedService && (
            <Card className="space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                5. Review &amp; Confirm
              </h2>

              <div className="space-y-3 divide-y divide-border-subtle text-sm">
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-xs text-text-muted">Treatment</p>
                    <p className="font-medium text-text-primary">{selectedService.name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-medium text-accent-primary-hover hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between pt-3">
                  <div>
                    <p className="text-xs text-text-muted">Specialist</p>
                    <p className="font-medium text-text-primary">
                      {selectedStaffId === 'any'
                        ? 'Any Available Specialist'
                        : staff.find((m) => m.id === selectedStaffId)?.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-medium text-accent-primary-hover hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between pt-3">
                  <div>
                    <p className="text-xs text-text-muted">Date &amp; Time</p>
                    <p className="font-medium text-text-primary">
                      {selectedDate} at {formatTime12h(selectedTime)} (
                      {formatDuration(selectedService.durationMinutes)})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-medium text-accent-primary-hover hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-center justify-between pt-3">
                  <div>
                    <p className="text-xs text-text-muted">Guest</p>
                    <p className="font-medium text-text-primary">
                      {customerName} · {customerPhone}
                    </p>
                    {notes && <p className="mt-1 text-xs text-text-muted">Note: {notes}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="text-xs font-medium text-accent-primary-hover hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="text-sm font-medium text-text-primary">Total Due at Studio</span>
                <span className="font-editorial text-2xl font-semibold text-text-primary">
                  {formatPKR(selectedService.pricePKR)}
                </span>
              </div>

              <Button size="lg" className="w-full" onClick={handleConfirmBooking}>
                Confirm Appointment
              </Button>
            </Card>
          )}
        </div>

        {/* Persistent Booking Summary Sidebar */}
        <aside className="lg:col-span-4">
          <Card className="sticky top-28 bg-bg-secondary/50">
            <h3 className="font-editorial text-xl font-semibold text-text-primary">
              Booking Summary
            </h3>
            <div className="mt-4 space-y-3 border-t border-border-subtle pt-4 text-xs">
              <div>
                <p className="text-text-muted">Treatment</p>
                <p className="font-medium text-text-primary">
                  {selectedService ? selectedService.name : 'Not selected yet'}
                </p>
              </div>
              <div>
                <p className="text-text-muted">Specialist</p>
                <p className="font-medium text-text-primary">
                  {selectedStaffId === 'any'
                    ? 'Any Available Specialist'
                    : staff.find((m) => m.id === selectedStaffId)?.name || 'Not selected'}
                </p>
              </div>
              <div>
                <p className="text-text-muted">Date &amp; Time</p>
                <p className="font-medium text-text-primary">
                  {selectedTime
                    ? `${selectedDate} · ${formatTime12h(selectedTime)}`
                    : selectedDate}
                </p>
              </div>
              {selectedService && (
                <div className="flex items-center justify-between border-t border-border-subtle pt-3 text-sm">
                  <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(selectedService.durationMinutes)}
                  </span>
                  <span className="font-semibold text-text-primary">
                    {formatPKR(selectedService.pricePKR)}
                  </span>
                </div>
              )}
            </div>
          </Card>
        </aside>
      </div>

      {/* Mobile / Tablet Sticky Bottom Summary Bar */}
      {selectedService && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-border-subtle bg-bg-primary/95 px-5 py-3 backdrop-blur-md lg:hidden">
          <div className="min-w-0 pr-3">
            <p className="truncate text-xs font-semibold text-text-primary">
              {selectedService.name}
            </p>
            <p className="text-[11px] text-text-muted">
              {formatPKR(selectedService.pricePKR)} · {formatDuration(selectedService.durationMinutes)}
            </p>
          </div>
          {step === 5 ? (
            <Button size="sm" className="min-h-[44px] shrink-0" onClick={handleConfirmBooking}>
              Confirm
            </Button>
          ) : (
            <Button
              size="sm"
              className="min-h-[44px] shrink-0"
              disabled={(step === 3 && !selectedTime) || step === 4}
              onClick={() => setStep((prev) => Math.min(5, prev + 1))}
            >
              Continue
            </Button>
          )}
        </div>
      )}
    </PageWrapper>
  );
};
