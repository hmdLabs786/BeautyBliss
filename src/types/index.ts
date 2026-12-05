export type ServiceCategory =
  | 'Hair & Styling'
  | 'Skincare & Facials'
  | 'Bridal & Makeup'
  | 'Nails & Spa'
  | 'Wellness & Massage';

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface WorkingHours {
  isOpen: boolean;
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  durationMinutes: number;
  pricePKR: number;
  isActive: boolean;
  isFeatured: boolean;
  benefits: string[];
  imageUrl: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  serviceIds: string[];
  experienceYears: number;
  avatarUrl: string;
  isActive: boolean;
  schedule: Record<DayOfWeek, WorkingHours>;
}

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled' | 'no-show';

export interface Booking {
  id: string;
  referenceCode: string; // e.g. "BB-2026-4821"
  serviceId: string;
  serviceNameSnapshot: string;
  priceSnapshotPKR: number;
  durationSnapshotMinutes: number;
  staffId: string;
  staffNameSnapshot: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  date: string; // ISO "YYYY-MM-DD"
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  status: BookingStatus;
  createdAt: string;
}

export interface BusinessSettings {
  studioName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  slotIntervalMinutes: number;
  bufferMinutes: number;
  advanceBookingDays: number;
  cancellationPolicy: string;
  openingHours: Record<DayOfWeek, WorkingHours>;
  demoDisclaimer: string;
}

export type ActivityEntityType = 'booking' | 'service' | 'staff' | 'settings';

export interface ActivityLog {
  id: string;
  timestamp: string;
  actor: 'Customer' | 'Admin' | 'System';
  action: string;
  details: string;
  entityType: ActivityEntityType;
}
