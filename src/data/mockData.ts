import type {
  ActivityLog,
  Booking,
  BusinessSettings,
  DayOfWeek,
  Service,
  Staff,
  WorkingHours,
} from '../types';
import { addDaysISO, getTodayISO } from '../utils/formatters';

/**
 * SAMPLE / DEMO DATA — BeautyBliss (Clifton, Karachi)
 * Showcase project for Sitely Digital Studio, Karachi.
 */

const standardDay: WorkingHours = { isOpen: true, startTime: '10:00', endTime: '20:00' };
const weekendDay: WorkingHours = { isOpen: true, startTime: '11:00', endTime: '21:00' };
const closedDay: WorkingHours = { isOpen: false, startTime: '10:00', endTime: '20:00' };

export const INITIAL_SETTINGS: BusinessSettings = {
  studioName: 'BeautyBliss',
  tagline: 'Bespoke Beauty & Holistic Wellness Studio',
  address: 'Plot 14-C, Block 4, Clifton, Karachi',
  phone: '+92 21 3583 4910',
  whatsappNumber: '+92 300 8210044',
  email: 'concierge@beautybliss.pk',
  slotIntervalMinutes: 30,
  bufferMinutes: 15,
  advanceBookingDays: 30,
  cancellationPolicy:
    'Complimentary rescheduling or cancellation up to 6 hours prior to your reserved ritual.',
  openingHours: {
    0: weekendDay, // Sunday
    1: closedDay, // Monday (Studio Rest Day)
    2: standardDay,
    3: standardDay,
    4: standardDay,
    5: standardDay,
    6: weekendDay, // Saturday
  },
  demoDisclaimer:
    'Portfolio Showcase: All services, PKR pricing, and bookings are sample demo data for Sitely Digital Studio, Karachi.',
};

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv_hydrafacial',
    slug: 'signature-hydra-radiance-facial',
    name: 'Signature Hydra-Radiance Facial',
    category: 'Skincare & Facials',
    shortDescription: 'Multi-step clinical glow ritual with botanical peptide infusion.',
    fullDescription:
      'A multi-step clinical glow ritual combining gentle enzymatic exfoliation, painless vortex extraction, and botanical peptide infusion tailored for Karachi’s coastal climate.',
    durationMinutes: 60,
    pricePKR: 12500,
    isActive: true,
    isFeatured: true,
    benefits: [
      'Deeply hydrates sun-stressed skin',
      'Refines pores without redness',
      'Instant glass-skin luminosity',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_sculpt_facial',
    slug: 'buccal-lymphatic-sculpt-facial',
    name: 'Buccal & Lymphatic Sculpt Facial',
    category: 'Skincare & Facials',
    shortDescription: 'Non-invasive facial contouring and tension release.',
    fullDescription:
      'Targeted intra-oral buccal massage and lymphatic drainage to lift cheekbones, soften jaw tension, and restore natural radiance.',
    durationMinutes: 75,
    pricePKR: 15000,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Visibly lifts and de-puffs',
      'Relieves TMJ and jaw tension',
      'Boosts micro-circulation',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_balayage',
    slug: 'editorial-balayage-silk-gloss',
    name: 'Editorial Balayage & Silk Gloss',
    category: 'Hair & Styling',
    shortDescription: 'Hand-painted dimensional color with bond-building gloss.',
    fullDescription:
      'Hand-painted dimensional color customized to your skin undertone, finished with an ammonia-free bond-building gloss and signature blowout.',
    durationMinutes: 150,
    pricePKR: 28000,
    isActive: true,
    isFeatured: true,
    benefits: [
      'Seamless, low-maintenance grow-out',
      'Ammonia-free bond protection',
      'Includes signature blowout',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_keratin',
    slug: 'botanical-silk-keratin-therapy',
    name: 'Botanical Silk Keratin Therapy',
    category: 'Hair & Styling',
    shortDescription: 'Formaldehyde-free frizz control for humid coastal weather.',
    fullDescription:
      'Smoothing amino-acid and botanical keratin infusion that tames frizz for up to 16 weeks while preserving natural volume and movement.',
    durationMinutes: 120,
    pricePKR: 22000,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Zero harsh fumes or formaldehyde',
      'Humidity-proof shine',
      'Cuts daily styling time in half',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_blowout',
    slug: 'signature-velvet-blowout',
    name: 'Signature Velvet Blowout',
    category: 'Hair & Styling',
    shortDescription: 'Aromatic scalp cleanse and bouncy editorial blowout.',
    fullDescription:
      'Begins with a relaxing rosemary-oil scalp massage, followed by a nourishing mask and round-brush volume styling.',
    durationMinutes: 45,
    pricePKR: 4500,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Long-lasting bounce and movement',
      'Includes aromatic scalp massage',
      'Heat-protected mirror finish',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_bridal_couture',
    slug: 'luxury-bridal-couture-styling',
    name: 'Luxury Bridal Couture Styling',
    category: 'Bridal & Makeup',
    shortDescription: 'Complete bridal makeup, hair architecture, and dupatta setting.',
    fullDescription:
      'Our signature bridal experience featuring skin-first airbrush complexion, custom lash artistry, intricate hair architecture, and precision dupatta pinning.',
    durationMinutes: 180,
    pricePKR: 45000,
    isActive: true,
    isFeatured: true,
    benefits: [
      '16-hour humidity-resistant wear',
      'Includes pre-event skin prep',
      'Dedicated bridal suite privacy',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_party_glam',
    slug: 'editorial-soft-glam-makeup',
    name: 'Editorial Soft-Glam Makeup',
    category: 'Bridal & Makeup',
    shortDescription: 'Luminous evening makeup for mehndi, walima guests, and galas.',
    fullDescription:
      'Effortless, camera-ready soft glam tailored to your outfit and lighting, paired with sleek waves or an understated chignon.',
    durationMinutes: 90,
    pricePKR: 14000,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Weightless, skin-like finish',
      'Custom-blended lip & cheek tones',
      'Includes hair styling',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_gel_mani',
    slug: 'japanese-gel-manicure-ritual',
    name: 'Japanese Gel Manicure Ritual',
    category: 'Nails & Spa',
    shortDescription: 'Precision cuticle care, builder-gel overlay, and rose-oil massage.',
    fullDescription:
      'Ultra-clean Russian cuticle refinement, breathable Japanese builder-gel overlay for natural nail strength, and a warm rose-oil hand massage.',
    durationMinutes: 60,
    pricePKR: 5500,
    isActive: true,
    isFeatured: true,
    benefits: [
      '3+ weeks chip-free wear',
      'Strengthens natural nail plate',
      '10-free non-toxic gel formulas',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_spa_pedi',
    slug: 'warm-stone-botanical-pedicure',
    name: 'Warm Stone Botanical Pedicure',
    category: 'Nails & Spa',
    shortDescription: 'Mineral soak, callus refinement, and basalt stone foot massage.',
    fullDescription:
      'Restorative foot ritual with Dead Sea mineral salts, gentle exfoliation, warm basalt stone massage, and sheer or classic polish.',
    durationMinutes: 60,
    pricePKR: 6000,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Relieves tired feet and ankles',
      'Deeply softens dry heels',
      'Includes warm towel wrap',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_hammam',
    slug: 'moroccan-rose-oud-spa-ritual',
    name: 'Moroccan Rose & Oud Spa Ritual',
    category: 'Wellness & Massage',
    shortDescription: 'Aromatic exfoliation, basalt stone massage, and damask rose wrap.',
    fullDescription:
      'Full-body aromatic exfoliation, warm basalt stone massage, and deeply hydrating damask rose & oud body wrap in our candlelit suite.',
    durationMinutes: 90,
    pricePKR: 16500,
    isActive: true,
    isFeatured: true,
    benefits: [
      'Melts deep muscular tension',
      'Silky, nourished skin',
      'Calms the nervous system',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
  {
    id: 'srv_aromatherapy',
    slug: 'holistic-aromatherapy-massage',
    name: 'Holistic Aromatherapy Massage',
    category: 'Wellness & Massage',
    shortDescription: 'Custom essential-oil Swedish & deep-tissue blend.',
    fullDescription:
      'A 60-minute bespoke full-body massage using cold-pressed sweet almond oil infused with lavender, bergamot, and frankincense.',
    durationMinutes: 60,
    pricePKR: 9500,
    isActive: true,
    isFeatured: false,
    benefits: [
      'Improves sleep quality',
      'Releases shoulder & neck stiffness',
      'Custom essential oil blend',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800w=900&q=80q=75',
  },
];

const makeSchedule = (offDays: DayOfWeek[]): Record<DayOfWeek, WorkingHours> => {
  const days: DayOfWeek[] = [0, 1, 2, 3, 4, 5, 6];
  return days.reduce((acc, day) => {
    if (offDays.includes(day)) {
      acc[day] = closedDay;
    } else if (day === 0 || day === 6) {
      acc[day] = weekendDay;
    } else {
      acc[day] = standardDay;
    }
    return acc;
  }, {} as Record<DayOfWeek, WorkingHours>);
};

export const INITIAL_STAFF: Staff[] = [
  {
    id: 'stf_zoya',
    name: 'Zoya Mansoor',
    role: 'Creative Director & Bridal Artist',
    bio: 'With over 11 years in editorial and bridal artistry across Karachi and Dubai, Zoya specializes in luminous, skin-first bridal looks.',
    specialties: ['Bridal Couture', 'Editorial Glam', 'Hair Architecture'],
    serviceIds: ['srv_bridal_couture', 'srv_party_glam', 'srv_blowout'],
    experienceYears: 11,
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500w=500&q=80q=75',
    isActive: true,
    schedule: makeSchedule([1]), // Off Monday
  },
  {
    id: 'stf_ayesha',
    name: 'Ayesha Siddiqui',
    role: 'Lead Dermal Aesthetician',
    bio: 'Certified clinical aesthetician focused on barrier repair, lymphatic sculpting, and non-invasive glass-skin facials.',
    specialties: ['Hydra-Radiance', 'Buccal Sculpt', 'Holistic Spa'],
    serviceIds: ['srv_hydrafacial', 'srv_sculpt_facial', 'srv_hammam', 'srv_aromatherapy'],
    experienceYears: 8,
    avatarUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500w=500&q=80q=75',
    isActive: true,
    schedule: makeSchedule([1, 0]), // Off Mon & Sun
  },
  {
    id: 'stf_maha',
    name: 'Maha Qureshi',
    role: 'Master Colorist & Nail Specialist',
    bio: 'Trained in London and Karachi, Maha crafts effortless lived-in color and minimalist Japanese gel nail artistry.',
    specialties: ['Balayage', 'Keratin Therapy', 'Japanese Gel'],
    serviceIds: ['srv_balayage', 'srv_keratin', 'srv_blowout', 'srv_gel_mani', 'srv_spa_pedi'],
    experienceYears: 7,
    avatarUrl:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=500w=500&q=80q=75',
    isActive: true,
    schedule: makeSchedule([1, 3]), // Off Mon & Wed
  },
  {
    id: 'stf_sana',
    name: 'Sana Alvi',
    role: 'Senior Wellness & Nail Therapist',
    bio: 'Holistic spa therapist specializing in Moroccan hammam rituals, warm stone therapy, and botanical nail care.',
    specialties: ['Moroccan Spa', 'Aromatherapy', 'Botanical Pedicure'],
    serviceIds: ['srv_hammam', 'srv_aromatherapy', 'srv_gel_mani', 'srv_spa_pedi'],
    experienceYears: 6,
    avatarUrl:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500w=500&q=80q=75',
    isActive: true,
    schedule: makeSchedule([1]), // Off Monday
  },
];

const today = getTodayISO();
const tomorrow = addDaysISO(today, 1);
const inTwoDays = addDaysISO(today, 2);
const yesterday = addDaysISO(today, -1);
const twoDaysAgo = addDaysISO(today, -2);

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bkg_demo_1',
    referenceCode: 'BB-2026-1042',
    serviceId: 'srv_hydrafacial',
    serviceNameSnapshot: 'Signature Hydra-Radiance Facial',
    priceSnapshotPKR: 12500,
    durationSnapshotMinutes: 60,
    staffId: 'stf_ayesha',
    staffNameSnapshot: 'Ayesha Siddiqui',
    customerName: 'Hira Tariq',
    customerPhone: '+923008214490',
    notes: 'Sensitive skin, prefers fragrance-free mist.',
    date: today,
    startTime: '11:00',
    endTime: '12:00',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_2',
    referenceCode: 'BB-2026-1089',
    serviceId: 'srv_balayage',
    serviceNameSnapshot: 'Editorial Balayage & Silk Gloss',
    priceSnapshotPKR: 28000,
    durationSnapshotMinutes: 150,
    staffId: 'stf_maha',
    staffNameSnapshot: 'Maha Qureshi',
    customerName: 'Sana Raza',
    customerPhone: '+923212948811',
    notes: 'Looking for warm caramel tones.',
    date: today,
    startTime: '14:00',
    endTime: '16:30',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_3',
    referenceCode: 'BB-2026-1104',
    serviceId: 'srv_bridal_couture',
    serviceNameSnapshot: 'Luxury Bridal Couture Styling',
    priceSnapshotPKR: 45000,
    durationSnapshotMinutes: 180,
    staffId: 'stf_zoya',
    staffNameSnapshot: 'Zoya Mansoor',
    customerName: 'Maham Sheikh',
    customerPhone: '+923332190445',
    notes: 'Walima reception at 8 PM.',
    date: tomorrow,
    startTime: '12:00',
    endTime: '15:00',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_4',
    referenceCode: 'BB-2026-1120',
    serviceId: 'srv_hammam',
    serviceNameSnapshot: 'Moroccan Rose & Oud Spa Ritual',
    priceSnapshotPKR: 16500,
    durationSnapshotMinutes: 90,
    staffId: 'stf_sana',
    staffNameSnapshot: 'Sana Alvi',
    customerName: 'Anumta Khan',
    customerPhone: '+923458112290',
    date: tomorrow,
    startTime: '16:00',
    endTime: '17:30',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_5',
    referenceCode: 'BB-2026-1145',
    serviceId: 'srv_gel_mani',
    serviceNameSnapshot: 'Japanese Gel Manicure Ritual',
    priceSnapshotPKR: 5500,
    durationSnapshotMinutes: 60,
    staffId: 'stf_sana',
    staffNameSnapshot: 'Sana Alvi',
    customerName: 'Zainab Farooq',
    customerPhone: '+923018229910',
    date: inTwoDays,
    startTime: '13:00',
    endTime: '14:00',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_6',
    referenceCode: 'BB-2026-0981',
    serviceId: 'srv_sculpt_facial',
    serviceNameSnapshot: 'Buccal & Lymphatic Sculpt Facial',
    priceSnapshotPKR: 15000,
    durationSnapshotMinutes: 75,
    staffId: 'stf_ayesha',
    staffNameSnapshot: 'Ayesha Siddiqui',
    customerName: 'Nadia Hussain',
    customerPhone: '+923002113344',
    date: yesterday,
    startTime: '15:00',
    endTime: '16:15',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_7',
    referenceCode: 'BB-2026-0954',
    serviceId: 'srv_blowout',
    serviceNameSnapshot: 'Signature Velvet Blowout',
    priceSnapshotPKR: 4500,
    durationSnapshotMinutes: 45,
    staffId: 'stf_zoya',
    staffNameSnapshot: 'Zoya Mansoor',
    customerName: 'Fatima Javed',
    customerPhone: '+923224556677',
    date: yesterday,
    startTime: '17:00',
    endTime: '17:45',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bkg_demo_8',
    referenceCode: 'BB-2026-0912',
    serviceId: 'srv_aromatherapy',
    serviceNameSnapshot: 'Holistic Aromatherapy Massage',
    priceSnapshotPKR: 9500,
    durationSnapshotMinutes: 60,
    staffId: 'stf_sana',
    staffNameSnapshot: 'Sana Alvi',
    customerName: 'Mariam Ali',
    customerPhone: '+923345566778',
    date: twoDaysAgo,
    startTime: '12:00',
    endTime: '13:00',
    status: 'cancelled',
    createdAt: new Date().toISOString(),
  },
];

export const DEMO_LOOKUP_SAMPLES = [
  { label: 'Hira Tariq (Today)', referenceCode: 'BB-2026-1042', phone: '0300-8214490' },
  { label: 'Maham Sheikh (Bridal)', referenceCode: 'BB-2026-1104', phone: '0333-2190445' },
  { label: 'Nadia Hussain (Completed)', referenceCode: 'BB-2026-0981', phone: '0300-2113344' },
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log_init_1',
    timestamp: new Date().toISOString(),
    actor: 'System',
    action: 'Demo Environment Initialized',
    details: 'Loaded 11 luxury services, 4 artisans, and 8 sample Karachi bookings.',
    entityType: 'settings',
  },
];
