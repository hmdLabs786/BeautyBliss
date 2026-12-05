import type { Booking, BusinessSettings, Service, Staff } from '../types';
import { minutesToTime, timeToMinutes } from '../utils/formatters';

/**
 * Check if two [start, end) minute intervals overlap.
 */
export function intervalsOverlap(
  startA: number,
  endA: number,
  startB: number,
  endB: number,
): boolean {
  return startA < endB && startB < endA;
}

/**
 * Determine whether a staff member has a scheduling conflict on a given date/time.
 */
export function hasStaffConflict(
  bookings: Booking[],
  staffId: string,
  date: string,
  startTime: string,
  durationMinutes: number,
  excludeBookingId?: string,
): boolean {
  const reqStart = timeToMinutes(startTime);
  const reqEnd = reqStart + durationMinutes;

  return bookings.some((b) => {
    if (b.id === excludeBookingId) return false;
    if (b.status === 'cancelled') return false;
    if (b.staffId !== staffId || b.date !== date) return false;

    const existingStart = timeToMinutes(b.startTime);
    const existingEnd = timeToMinutes(b.endTime);
    return intervalsOverlap(reqStart, reqEnd, existingStart, existingEnd);
  });
}

/**
 * Calculate available start-time slots ("HH:mm") for a given service, staff, and date.
 */
export function getAvailableSlots(
  service: Service,
  staff: Staff,
  date: string,
  bookings: Booking[],
  settings: BusinessSettings,
): string[] {
  const dayOfWeek = new Date(`${date}T00:00:00`).getDay();
  if (!staff.active || !staff.workingDays.includes(dayOfWeek)) {
    return [];
  }

  const openMin = timeToMinutes(settings.openingTime);
  const closeMin = timeToMinutes(settings.closingTime);
  const interval = settings.slotIntervalMinutes;
  const slots: string[] = [];

  for (let t = openMin; t + service.durationMinutes <= closeMin; t += interval) {
    const candidate = minutesToTime(t);
    if (!hasStaffConflict(bookings, staff.id, date, candidate, service.durationMinutes)) {
      slots.push(candidate);
    }
  }

  return slots;
}
