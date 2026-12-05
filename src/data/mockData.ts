import type {
  ActivityLog,
  Booking,
  BusinessSettings,
  Service,
  Staff,
} from '../types';

/**
 * SAMPLE / DEMO DATA — BeautyBliss (Clifton, Karachi)
 * Showcase project for Sitely Digital Studio, Karachi.
 */

export const INITIAL_SETTINGS: BusinessSettings = {
  studioName: 'BeautyBliss',
  tagline: 'Bespoke Beauty & Holistic Wellness Studio',
  address: 'Plot 14-C, Block 4, Clifton, Karachi',
  phone: '+92 21 3583 4910',
  email: 'concierge@beautybliss.pk',
  openingTime: '10:00',
  closingTime: '20:00',
  slotIntervalMinutes: 30,
  currency: 'PKR',
};

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv_hydrafacial',
    slug: 'signature-hydra-radiance-facial',
    name: 'Signature Hydra-Radiance Facial',
    category: 'Facials & Skin',
    description:
      'A multi-step clinical glow ritual combining gentle enzymatic exfoliation, painless extraction, and botanical peptide infusion tailored for Karachi’s coastal climate.',
    durationMinutes: 60,
    pricePKR: 12500,
    featured: true,
    active: true,
  },
  {
    id: 'srv_balayage',
    slug: 'editorial-balayage-gloss',
    name: 'Editorial Balayage & Silk Gloss',
    category: 'Hair Artistry',
    description:
      'Hand-painted dimensional color customized to your skin undertone, finished with an ammonia-free bond-building gloss and signature blowout.',
    durationMinutes: 150,
    pricePKR: 28000,
    featured: true,
    active: true,
  },
  {
    id: 'srv_bridal',
    slug: 'luxury-bridal-couture-styling',
    name: 'Luxury Bridal Couture Styling',
    category: 'Bridal & Editorial',
    description:
      'Complete bridal makeup, dupatta setting, and bespoke hair architecture designed for timeless photography and all-evening wear.',
    durationMinutes: 180,
    pricePKR: 65000,
    featured: true,
    active: true,
  },
  {
    id: 'srv_gel_mani',
    slug: 'japanese-gel-manicure-ritual',
    name: 'Japanese Gel Manicure Ritual',
    category: 'Nails & Hands',
    description:
      'Precision cuticle care, builder-gel overlay for natural nail strength, and warm rose-oil hand massage.',
    durationMinutes: 60,
    pricePKR: 5500,
    featured: false,
    active: true,
  },
  {
    id: 'srv_hammam',
    slug: 'moroccan-rose-spa-ritual',
    name: 'Moroccan Rose & Oud Spa Ritual',
    category: 'Spa & Wellness',
    description:
      'Full-body aromatic exfoliation, warm basalt stone massage, and deeply hydrating damask rose body wrap.',
    durationMinutes: 90,
    pricePKR: 16500,
    featured: true,
    active: true,
  },
];

export const INITIAL_STAFF: Staff[] = [
  {
    id: 'stf_zoya',
    name: 'Zoya Mansoor',
    role: 'Creative Director & Bridal Artist',
    bio: 'With over 11 years in editorial and bridal artistry across Karachi and Dubai, Zoya specializes in luminous, skin-first bridal looks.',
    specialties: ['Bridal & Editorial', 'Hair Artistry'],
    workingDays: [2, 3, 4, 5, 6, 0], // Tue - Sun
    active: true,
  },
  {
    id: 'stf_ayesha',
    name: 'Ayesha Siddiqui',
    role: 'Lead Dermal Aesthetician',
    bio: 'Certified clinical aesthetician focused on barrier repair, lymphatic sculpting, and non-invasive glass-skin facials.',
    specialties: ['Facials & Skin', 'Spa & Wellness'],
    workingDays: [1, 2, 3, 4, 5, 6], // Mon - Sat
    active: true,
  },
  {
    id: 'stf_maha',
    name: 'Maha Qureshi',
    role: 'Master Colorist & Nail Specialist',
    bio: 'Trained in London and Karachi, Maha crafts effortless lived-in color and minimalist Japanese gel nail artistry.',
    specialties: ['Hair Artistry', 'Nails & Hands'],
    workingDays: [1, 2, 3, 4, 5, 6], // Mon - Sat
    active: true,
  },
];

const todayISO = new Date().toISOString().split('T')[0];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bkg_demo_1',
    referenceCode: 'BB-KHI-1042',
    customerName: 'Hira Tariq',
    customerPhone: '+92 300 8214490',
    customerEmail: 'hira.tariq@example.com',
    serviceId: 'srv_hydrafacial',
    staffId: 'stf_ayesha',
    date: todayISO,
    startTime: '11:00',
    endTime: '12:00',
    status: 'confirmed',
    notes: 'Sensitive skin, prefers fragrance-free mist.',
    totalPricePKR: 12500,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_2',
    referenceCode: 'BB-KHI-1089',
    customerName: 'Sana Raza',
    customerPhone: '+92 321 2948811',
    customerEmail: 'sana.raza@example.com',
    serviceId: 'srv_balayage',
    staffId: 'stf_maha',
    date: todayISO,
    startTime: '14:00',
    endTime: '16:30',
    status: 'pending',
    notes: 'Looking for warm caramel tones.',
    totalPricePKR: 28000,
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log_init_1',
    timestamp: new Date().toISOString(),
    actor: 'System',
    action: 'Demo Environment Initialized',
    details: 'Loaded sample Karachi studio data (services, staff, and demo bookings).',
  },
];
