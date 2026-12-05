import type { Booking, BusinessSettings, DayOfWeek, Service, Staff } from '../types';
import { getTodayISO, minutesToTime, timeToMinutes } from '../utils/formatters';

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
 * Accounts for bufferMinutes after each appointment.
 */
export function hasStaffConflict(
  bookings: Booking[],
  staffId: string,
  date: string,
  startTime: string,
  durationMinutes: number,
  bufferMinutes = 0,
  excludeBookingId?: string,
): boolean {
  const reqStart = timeToMinutes(startTime);
  const reqEnd = reqStart + durationMinutes + bufferMinutes;

  return bookings.some((b) => {
    if (b.id === excludeBookingId) return false;
    if (b.status === 'cancelled' || b.status === 'no-show') return false;
    if (b.staffId !== staffId || b.date !== date) return false;

    const existingStart = timeToMinutes(b.startTime);
    const existingEnd = timeToMinutes(b.endTime) + bufferMinutes;
    return intervalsOverlap(reqStart, reqEnd, existingStart, existingEnd);
  });
}

/**
 * Calculate available start-time slots ("HH:mm") for a specific staff member.
 */
export function getAvailableSlotsForStaff(
  service: Service,
  staff: Staff,
  date: string,
  bookings: Booking[],
  settings: BusinessSettings,
  excludeBookingId?: string,
): string[] {
  if (!staff.isActive || !service.isActive) return [];
  if (!staff.serviceIds.includes(service.id)) return [];

  const dayOfWeek = new Date(`${date}T00:00:00`).getDay() as DayOfWeek;
  const studioHours = settings.openingHours[dayOfWeek];
  const staffHours = staff.schedule[dayOfWeek];

  if (!studioHours?.isOpen || !staffHours?.isOpen) {
    return [];
  }

  const openMin = Math.max(
    timeToMinutes(studioHours.startTime),
    timeToMinutes(staffHours.startTime),
  );
  const closeMin = Math.min(
    timeToMinutes(studioHours.endTime),
    timeToMinutes(staffHours.endTime),
  );

  const isToday = date === getTodayISO();
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const interval = settings.slotIntervalMinutes;
  const totalNeeded = service.durationMinutes + settings.bufferMinutes;
  const slots: string[] = [];

  for (let t = openMin; t + totalNeeded <= closeMin; t += interval) {
    if (isToday && t <= currentMinutes + 15) {
      continue;
    }
    const candidate = minutesToTime(t);
    if (
      !hasStaffConflict(
        bookings,
        staff.id,
        date,
        candidate,
        service.durationMinutes,
        settings.bufferMinutes,
        excludeBookingId,
      )
    ) {
      slots.push(candidate);
    }
  }

  return slots;
}

/**
 * Calculate available start-time slots for either a specific staffId or 'any'.
 */
export function getAvailableSlotsForSelection(
  service: Service,
  staffIdOrAny: string,
  date: string,
  staffList: Staff[],
  bookings: Booking[],
  settings: BusinessSettings,
  excludeBookingId?: string,
): string[] {
  if (staffIdOrAny !== 'any') {
    const member = staffList.find((s) => s.id === staffIdOrAny);
    if (!member) return [];
    return getAvailableSlotsForStaff(service, member, date, bookings, settings, excludeBookingId);
  }

  const qualified = staffList.filter(
    (s) => s.isActive && s.serviceIds.includes(service.id),
  );
  const slotSet = new Set<string>();

  for (const member of qualified) {
    const memberSlots = getAvailableSlotsForStaff(
      service,
      member,
      date,
      bookings,
      settings,
      excludeBookingId,
    );
    memberSlots.forEach((slot) => slotSet.add(slot));
  }

  return Array.from(slotSet).sort((a, b) => timeToMinutes(a) - timeToMinutes(b));
}

/**
 * Atomically resolve & verify the best available staff member for a given slot.
 * Returns null if no qualified staff member is conflict-free at that exact time.
 */
export function resolveBestStaffForSlot(
  service: Service,
  staffIdOrAny: string,
  date: string,
  startTime: string,
  staffList: Staff[],
  bookings: Booking[],
  settings: BusinessSettings,
  excludeBookingId?: string,
): Staff | null {
  if (staffIdOrAny !== 'any') {
    const member = staffList.find((s) => s.id === staffIdOrAny);
    if (!member) return null;
    const validSlots = getAvailableSlotsForStaff(
      service,
      member,
      date,
      bookings,
      settings,
      excludeBookingId,
    );
    return validSlots.includes(startTime) ? member : null;
  }

  const qualified = staffList.filter(
    (s) => s.isActive && s.serviceIds.includes(service.id),
  );

  for (const member of qualified) {
    const validSlots = getAvailableSlotsForStaff(
      service,
      member,
      date,
      bookings,
      settings,
      excludeBookingId,
    );
    if (validSlots.includes(startTime)) {
      return member;
    }
  }

  return null;
}
