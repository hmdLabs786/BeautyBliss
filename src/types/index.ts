export type ServiceCategory =
  | 'Facials & Skin'
  | 'Hair Artistry'
  | 'Bridal & Editorial'
  | 'Nails & Hands'
  | 'Spa & Wellness';

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  pricePKR: number;
  featured?: boolean;
  active: boolean;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: ServiceCategory[];
  workingDays: number[]; // 0 = Sunday, 6 = Saturday
  active: boolean;
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  referenceCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceId: string;
  staffId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  status: BookingStatus;
  notes?: string;
  totalPricePKR: number;
  createdAt: string;
}

export interface BusinessSettings {
  studioName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  openingTime: string; // HH:mm
  closingTime: string; // HH:mm
  slotIntervalMinutes: number;
  currency: 'PKR';
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  actor: 'Customer' | 'Admin' | 'System';
  action: string;
  details: string;
}
