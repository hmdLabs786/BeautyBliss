import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_LOGS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_STAFF,
} from '../data/mockData';
import { storageService } from '../services/storageService';
import type {
  ActivityLog,
  Booking,
  BookingStatus,
  BusinessSettings,
  Service,
  Staff,
} from '../types';
import { generateId } from '../utils/formatters';

interface BeautyBlissContextValue {
  services: Service[];
  staff: Staff[];
  bookings: Booking[];
  settings: BusinessSettings;
  logs: ActivityLog[];
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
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

  const appendLog = (actor: ActivityLog['actor'], action: string, details: string) => {
    const entry: ActivityLog = {
      id: generateId('log'),
      timestamp: new Date().toISOString(),
      actor,
      action,
      details,
    };
    setLogs((prev) => [entry, ...prev]);
  };

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    appendLog(
      'Customer',
      'Booking Created',
      `Ref ${booking.referenceCode} for ${booking.customerName} on ${booking.date} at ${booking.startTime}`,
    );
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b)),
    );
    appendLog('Admin', 'Booking Status Updated', `Booking ${id} marked as ${status}`);
  };

  const updateSettings = (next: BusinessSettings) => {
    setSettings(next);
    appendLog('Admin', 'Business Settings Updated', `Updated studio settings for ${next.studioName}`);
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
        addBooking,
        updateBookingStatus,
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
