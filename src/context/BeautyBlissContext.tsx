import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_LOGS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_STAFF,
} from '../data/mockData';
import { resolveBestStaffForSlot } from '../services/bookingService';
import { storageService } from '../services/storageService';
import type {
  ActivityEntityType,
  ActivityLog,
  Booking,
  BookingStatus,
  BusinessSettings,
  Service,
  Staff,
} from '../types';
import {
  generateId,
  generateReferenceCode,
  minutesToTime,
  normalizePKPhone,
  timeToMinutes,
} from '../utils/formatters';

export interface CreateBookingInput {
  serviceId: string;
  staffId: string; // specific staffId or 'any'
  date: string;
  startTime: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
}

interface BeautyBlissContextValue {
  services: Service[];
  staff: Staff[];
  bookings: Booking[];
  settings: BusinessSettings;
  logs: ActivityLog[];
  createBooking: (input: CreateBookingInput) => { ok: true; booking: Booking } | { ok: false; error: string };
  updateBookingStatus: (id: string, status: BookingStatus, actor?: 'Customer' | 'Admin') => void;
  rescheduleBooking: (
    id: string,
    date: string,
    startTime: string,
    staffId?: string,
  ) => { ok: true } | { ok: false; error: string };
  addService: (service: Omit<Service, 'id'>) => Service;
  updateService: (id: string, updates: Partial<Service>) => void;
  deleteService: (id: string) => void;
  toggleServiceStatus: (id: string) => void;
  addStaff: (member: Omit<Staff, 'id'>) => Staff;
  updateStaff: (id: string, updates: Partial<Staff>) => void;
  updateSettings: (next: BusinessSettings) => void;
  resetDemoData: () => void;
}

const BeautyBlissContext = createContext<BeautyBlissContextValue | undefined>(undefined);

export const BeautyBlissProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>(() =>
    storageService.get('services', INITIAL_SERVICES),
  );
  const [staff, setStaff] = useState<Staff[]>(() =>
    storageService.get('staff', INITIAL_STAFF),
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    storageService.get('bookings', INITIAL_BOOKINGS),
  );
  const [settings, setSettings] = useState<BusinessSettings>(() =>
    storageService.get('settings', INITIAL_SETTINGS),
  );
  const [logs, setLogs] = useState<ActivityLog[]>(() =>
    storageService.get('logs', INITIAL_LOGS),
  );

  useEffect(() => storageService.set('services', services), [services]);
  useEffect(() => storageService.set('staff', staff), [staff]);
  useEffect(() => storageService.set('bookings', bookings), [bookings]);
  useEffect(() => storageService.set('settings', settings), [settings]);
  useEffect(() => storageService.set('logs', logs), [logs]);

  const appendLog = (
    actor: ActivityLog['actor'],
    entityType: ActivityEntityType,
    action: string,
    details: string,
  ) => {
    const entry: ActivityLog = {
      id: generateId('log'),
      timestamp: new Date().toISOString(),
      actor,
      entityType,
      action,
      details,
    };
    setLogs((prev) => [entry, ...prev]);
  };

  const createBooking = (
    input: CreateBookingInput,
  ): { ok: true; booking: Booking } | { ok: false; error: string } => {
    const service = services.find((s) => s.id === input.serviceId && s.isActive);
    if (!service) {
      return { ok: false, error: 'Selected service is no longer available.' };
    }

    const assignedStaff = resolveBestStaffForSlot(
      service,
      input.staffId,
      input.date,
      input.startTime,
      staff,
      bookings,
      settings,
    );

    if (!assignedStaff) {
      return {
        ok: false,
        error: 'This time slot was just reserved. Please select another available time.',
      };
    }

    const endTime = minutesToTime(timeToMinutes(input.startTime) + service.durationMinutes);
    const newBooking: Booking = {
      id: generateId('bkg'),
      referenceCode: generateReferenceCode(),
      serviceId: service.id,
      serviceNameSnapshot: service.name,
      priceSnapshotPKR: service.pricePKR,
      durationSnapshotMinutes: service.durationMinutes,
      staffId: assignedStaff.id,
      staffNameSnapshot: assignedStaff.name,
      customerName: input.customerName.trim(),
      customerPhone: normalizePKPhone(input.customerPhone),
      notes: input.notes?.trim() || undefined,
      date: input.date,
      startTime: input.startTime,
      endTime,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    appendLog(
      'Customer',
      'booking',
      'Booking Created',
      `Ref ${newBooking.referenceCode} for ${newBooking.customerName} (${service.name} with ${assignedStaff.name} on ${newBooking.date} at ${newBooking.startTime})`,
    );

    return { ok: true, booking: newBooking };
  };

  const updateBookingStatus = (
    id: string,
    status: BookingStatus,
    actor: 'Customer' | 'Admin' = 'Admin',
  ) => {
    const target = bookings.find((b) => b.id === id);
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    appendLog(
      actor,
      'booking',
      'Booking Status Updated',
      `Ref ${target?.referenceCode ?? id} marked as ${status}`,
    );
  };

  const rescheduleBooking = (
    id: string,
    date: string,
    startTime: string,
    staffId?: string,
  ): { ok: true } | { ok: false; error: string } => {
    const existing = bookings.find((b) => b.id === id);
    if (!existing) return { ok: false, error: 'Booking not found.' };

    const service = services.find((s) => s.id === existing.serviceId);
    if (!service) return { ok: false, error: 'Associated service not found.' };

    const targetStaffId = staffId ?? existing.staffId;
    const assignedStaff = resolveBestStaffForSlot(
      service,
      targetStaffId,
      date,
      startTime,
      staff,
      bookings,
      settings,
      id,
    );

    if (!assignedStaff) {
      return { ok: false, error: 'Selected time slot is unavailable for this specialist.' };
    }

    const endTime = minutesToTime(timeToMinutes(startTime) + service.durationMinutes);
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              date,
              startTime,
              endTime,
              staffId: assignedStaff.id,
              staffNameSnapshot: assignedStaff.name,
            }
          : b,
      ),
    );

    appendLog(
      'Admin',
      'booking',
      'Booking Rescheduled',
      `Ref ${existing.referenceCode} moved to ${date} at ${startTime} with ${assignedStaff.name}`,
    );

    return { ok: true };
  };

  const addService = (input: Omit<Service, 'id'>): Service => {
    const created: Service = { ...input, id: generateId('srv') };
    setServices((prev) => [created, ...prev]);
    appendLog('Admin', 'service', 'Service Added', `Created "${created.name}"`);
    return created;
  };

  const updateService = (id: string, updates: Partial<Service>) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
    appendLog('Admin', 'service', 'Service Updated', `Updated service ${id}`);
  };

  const deleteService = (id: string) => {
    const target = services.find((s) => s.id === id);
    setServices((prev) => prev.filter((s) => s.id !== id));
    appendLog('Admin', 'service', 'Service Deleted', `Removed "${target?.name ?? id}"`);
  };

  const toggleServiceStatus = (id: string) => {
    const target = services.find((s) => s.id === id);
    if (!target) return;
    const nextActive = !target.isActive;
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isActive: nextActive } : s)),
    );
    appendLog(
      'Admin',
      'service',
      'Service Status Toggled',
      `"${target.name}" is now ${nextActive ? 'active' : 'inactive'}`,
    );
  };

  const addStaff = (input: Omit<Staff, 'id'>): Staff => {
    const created: Staff = { ...input, id: generateId('stf') };
    setStaff((prev) => [created, ...prev]);
    appendLog('Admin', 'staff', 'Staff Added', `Added specialist "${created.name}"`);
    return created;
  };

  const updateStaff = (id: string, updates: Partial<Staff>) => {
    setStaff((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    appendLog('Admin', 'staff', 'Staff Updated', `Updated specialist ${id}`);
  };

  const updateSettings = (next: BusinessSettings) => {
    setSettings(next);
    appendLog('Admin', 'settings', 'Settings Updated', `Updated studio settings for ${next.studioName}`);
  };

  const resetDemoData = () => {
    storageService.clearAll();
    setServices(INITIAL_SERVICES);
    setStaff(INITIAL_STAFF);
    setBookings(INITIAL_BOOKINGS);
    setSettings(INITIAL_SETTINGS);
    setLogs(INITIAL_LOGS);
  };

  return (
    <BeautyBlissContext.Provider
      value={{
        services,
        staff,
        bookings,
        settings,
        logs,
        createBooking,
        updateBookingStatus,
        rescheduleBooking,
        addService,
        updateService,
        deleteService,
        toggleServiceStatus,
        addStaff,
        updateStaff,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </BeautyBlissContext.Provider>
  );
};

export function useBeautyBliss(): BeautyBlissContextValue {
  const ctx = useContext(BeautyBlissContext);
  if (!ctx) {
    throw new Error('useBeautyBliss must be used within a BeautyBlissProvider');
  }
  return ctx;
}
