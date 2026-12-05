import React, { useEffect, useMemo, useState } from 'react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { getAvailableSlotsForSelection } from '../../services/bookingService';
import { formatDuration, formatPKR, formatTime12h, getTodayISO, isValidPKPhone } from '../../utils/formatters';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';

interface WalkInBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultStaffId?: string;
  defaultDate?: string;
  defaultTime?: string;
}

export const WalkInBookingModal: React.FC<WalkInBookingModalProps> = ({
  isOpen,
  onClose,
  defaultStaffId,
  defaultDate,
  defaultTime,
}) => {
  const { services, staff, bookings, settings, createBooking } = useBeautyBliss();
  const activeServices = useMemo(() => services.filter((s) => s.isActive), [services]);
  const activeStaff = useMemo(() => staff.filter((m) => m.isActive), [staff]);

  const [serviceId, setServiceId] = useState(activeServices[0]?.id || '');
  const [staffId, setStaffId] = useState(defaultStaffId || 'any');
  const [date, setDate] = useState(defaultDate || getTodayISO());
  const [startTime, setStartTime] = useState(defaultTime || '');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (defaultStaffId) setStaffId(defaultStaffId);
      if (defaultDate) setDate(defaultDate);
      if (defaultTime) setStartTime(defaultTime);
      setError('');
    }
  }, [isOpen, defaultStaffId, defaultDate, defaultTime]);

  const selectedService = activeServices.find((s) => s.id === serviceId);

  const availableSlots = useMemo(() => {
    if (!selectedService || !date) return [];
    return getAvailableSlotsForSelection(
      selectedService,
      staffId,
      date,
      staff,
      bookings,
      settings,
    );
  }, [selectedService, staffId, date, staff, bookings, settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return setError('Please select a treatment.');
    if (!startTime) return setError('Please select an available time slot.');
    if (customerName.trim().length < 2) return setError('Please enter guest name.');
    if (!isValidPKPhone(customerPhone)) {
      return setError('Please enter a valid Pakistani mobile number (e.g. 0300-1234567).');
    }

    const res = createBooking({
      serviceId: selectedService.id,
      staffId,
      date,
      startTime,
      customerName,
      customerPhone,
      notes,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Walk-In / Manual Booking">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
            Treatment
          </label>
          <select
            value={serviceId}
            onChange={(e) => {
              setServiceId(e.target.value);
              setStartTime('');
            }}
            className="w-full rounded-xl border border-border-subtle bg-white/80 px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
          >
            {activeServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({formatDuration(s.durationMinutes)} · {formatPKR(s.pricePKR)})
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Specialist
            </label>
            <select
              value={staffId}
              onChange={(e) => {
                setStaffId(e.target.value);
                setStartTime('');
              }}
              className="w-full rounded-xl border border-border-subtle bg-white/80 px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
            >
              <option value="any">Any Available Specialist</option>
              {activeStaff.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            type="date"
            label="Date"
            min={getTodayISO()}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setStartTime('');
            }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
            Available Time Slot
          </label>
          <select
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
            className="w-full rounded-xl border border-border-subtle bg-white/80 px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
          >
            <option value="">Select a time...</option>
            {availableSlots.map((slot) => (
              <option key={slot} value={slot}>
                {formatTime12h(slot)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Guest Name"
            placeholder="e.g. Ayesha Khan"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
          <Input
            label="Mobile Number"
            placeholder="0300-1234567"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            required
          />
        </div>

        <Input
          label="Notes (Optional)"
          placeholder="Walk-in preferences..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Create Booking</Button>
        </div>
      </form>
    </Modal>
  );
};
