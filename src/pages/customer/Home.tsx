import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { Badge } from '../../components/ui/Badge';
import { EditorialImage } from '../../components/ui/EditorialImage';
import {
  ScrollParallaxSection,
  StaggerReveal,
  Tilt3DCard,
} from '../../components/ui/MotionPrimitives';
import { formatDuration, formatPKR, formatTime12h } from '../../utils/formatters';

const MARQUEE_ITEMS = [
  'SIGNATURE BARAT & WALIMA COUTURE',
  'GLASS-SKIN HYDRAFACIAL & LED',
  'ROYAL UBTAN & MOROCCAN HAMMAM',
  'BRAZILIAN KERATIN & BALAYAGE',
  'RUSSIAN CUTICLE & CHROME NAILS',
];

const CURATED_WORLDS = [
  {
    title: 'Bridal & Couture',
    startingPKR: 24000,
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Clinical Skin & LED',
    startingPKR: 9500,
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Hair & Keratin Atelier',
    startingPKR: 4800,
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Hammam & Nail Studio',
    startingPKR: 6200,
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=75',
  },
];

const SAMPLE_REVIEWS = [
  {
    name: 'Areeba K.',
    treatment: 'Glass-Skin HydraFacial & LED',
    quote:
      'The calmest sanctuary. My skin looked luminous for days without a hint of redness.',
  },
  {
    name: 'Sana M.',
    treatment: 'Dimensional Caramel Balayage',
    quote:
      'Maha understood the exact warm undertone I wanted. Effortless, quiet luxury from start to finish.',
  },
  {
    name: 'Zara H.',
    treatment: 'Signature Barat & Walima Couture',
    quote:
      'Zoya and her team made my Walima morning completely serene. The finish lasted all night.',
  },
];

export const Home: React.FC = () => {
  const { services, staff, settings } = useBeautyBliss();

  const featuredServices = services.filter((s) => s.isActive && s.isFeatured).slice(0, 4);
  const activeStaff = staff.filter((m) => m.isActive);
  const activeServiceCount = services.filter((s) => s.isActive).length;

  const waDigits = settings.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    'Hello BeautyBliss Concierge, I would like to book a ritual.',
  )}`;

  const tueHours = settings.openingHours[2];
  const satHours = settings.openingHours[6];

  return (
    <div className="bg-alabaster-glow text-text-primary">
      {/* 1. Full-Viewport Dark Aurelia Obsidian Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0D0A0C] text-bg-primary">
        {/* Ambient Floating Gold-Plum Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-[#B84A62]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-[#E8C589]/15 blur-[130px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-subtle/40 bg-[#161014]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent-subtle backdrop-blur-md">
              Aurelia Bridal &amp; Aesthetic Atelier
            </span>

            <h1 className="mt-6 font-editorial text-5xl leading-[0.92] tracking-tight text-bg-primary sm:text-7xl lg:text-[5.5rem]">
              Sculpted Radiance, <br />
              <span className="italic text-aurelia-gold">Couture</span> Rituals.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-bg-primary/70 sm:text-base">
              An intimate house of bridal artistry, clinical glass-skin facials, and restorative
              Moroccan hammam rituals—crafted with unhurried precision.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-aurelia-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0D0A0C] hover:opacity-90 transition-opacity"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center rounded-full border border-bg-primary/25 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5">
            <ScrollParallaxSection offset={28}>
              <Tilt3DCard className="glass-dark ml-auto w-80 rounded-3xl p-3">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                  <EditorialImage
                    priority
                    src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80"
                    alt="Couture Bridal Artistry"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pt-3 pb-1 text-center">
                  <p className="font-syne text-[10px] font-bold uppercase tracking-[0.24em] text-accent-subtle">
                    Signature Bridal
                  </p>
                  <p className="font-editorial text-xl italic text-bg-primary">
                    Skin-First Luminous Artistry
                  </p>
                </div>
              </Tilt3DCard>
            </ScrollParallaxSection>
          </div>
        </div>

        <a
          href="#curated-worlds"
          aria-label="Scroll to Curated Worlds"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-accent-subtle/80 hover:text-accent-subtle transition-colors"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </section>

      {/* 2. Infinite Gold Marquee */}
      <div className="overflow-hidden border-y border-accent-subtle/25 bg-[#161014] py-3.5 text-accent-subtle">
        <div className="animate-editorial-marquee items-center gap-12 text-[11px] font-medium uppercase tracking-[0.26em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-12 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-bg-primary/35">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Curated Worlds Showcase */}
      <section id="curated-worlds" className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <StaggerReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-primary">
                Curated Worlds
              </p>
              <h2 className="mt-1 font-editorial text-4xl text-text-primary sm:text-5xl">
                The Four Pillars
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-text-muted">
              Each discipline is led by a senior specialist in private, sound-softened suites.
            </p>
          </div>
        </StaggerReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURATED_WORLDS.map((world, idx) => (
            <StaggerReveal key={world.title} delay={idx * 0.08}>
              <Tilt3DCard className="overflow-hidden rounded-3xl border border-accent-subtle/25 bg-[#161014] shadow-xl">
                <Link to="/services" className="group relative block aspect-[3/4] overflow-hidden">
                  <EditorialImage
                    src={world.image}
                    alt={world.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0C]/95 via-[#0D0A0C]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-bg-primary">
                    <p className="font-syne text-[10px] font-bold uppercase tracking-[0.2em] text-accent-subtle">
                      From {formatPKR(world.startingPKR)}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl leading-snug">{world.title}</h3>
                  </div>
                </Link>
              </Tilt3DCard>
            </StaggerReveal>
          ))}
        </div>
      </section>

      {/* 4. Featured Treatments (3D Glassmorphic Windows) */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 pb-20">
        <StaggerReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-primary">
                Signature Menu
              </p>
              <h2 className="mt-1 font-editorial text-4xl text-text-primary sm:text-5xl">
                Featured Rituals
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-text-primary hover:text-accent-primary transition-colors"
            >
              View all {activeServiceCount} treatments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </StaggerReveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, idx) => (
            <StaggerReveal key={service.id} delay={idx * 0.08}>
              <Tilt3DCard className="glass-light flex h-full flex-col overflow-hidden rounded-3xl p-3">
                <Link
                  to={`/services/${service.slug}`}
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-secondary"
                >
                  <EditorialImage
                    src={service.imageUrl}
                    alt={service.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-[#0D0A0C]/90 px-3 py-1 text-[11px] font-semibold text-accent-subtle">
                    {formatPKR(service.pricePKR)}
                  </span>
                </Link>

                <div className="mt-4 flex flex-1 flex-col px-1.5 pb-1.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-text-muted">
                    <span>{service.category}</span>
                    <span>{formatDuration(service.durationMinutes)}</span>
                  </div>

                  <Link to={`/services/${service.slug}`}>
                    <h3 className="mt-2 font-editorial text-2xl leading-snug text-text-primary hover:text-accent-primary transition-colors">
                      {service.name}
                    </h3>
                  </Link>

                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-text-muted">
                    {service.shortDescription}
                  </p>

                  <Link
                    to={`/book?serviceId=${service.id}`}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D0A0C] text-[11px] font-semibold uppercase tracking-[0.18em] text-bg-primary hover:bg-accent-primary transition-colors"
                  >
                    Reserve Ritual
                  </Link>
                </div>
              </Tilt3DCard>
            </StaggerReveal>
          ))}
        </div>
      </section>

      {/* 5. Artisans & Stylists Spotlight (Dark Velvet) */}
      <section className="bg-[#0D0A0C] py-20 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <StaggerReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-bg-primary/15 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-subtle">
                  The Artisans
                </p>
                <h2 className="mt-1 font-editorial text-4xl text-bg-primary sm:text-5xl">
                  Master Specialists
                </h2>
              </div>
              <Link
                to="/staff"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-subtle hover:underline"
              >
                Full directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </StaggerReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {activeStaff.map((member, idx) => (
              <StaggerReveal key={member.id} delay={idx * 0.08}>
                <Tilt3DCard className="glass-dark overflow-hidden rounded-3xl p-2.5">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <EditorialImage
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0C]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full border border-accent-subtle/50 bg-[#0D0A0C]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-subtle">
                      {member.experienceYears} Yrs Exp
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-editorial text-2xl text-bg-primary">{member.name}</h3>
                      <p className="text-[11px] text-bg-primary/75">{member.role}</p>
                    </div>
                  </div>
                  <Link
                    to={`/book?staffId=${member.id}`}
                    className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-subtle hover:bg-bg-velvet transition-colors"
                  >
                    Book with {member.name.split(' ')[0]} →
                  </Link>
                </Tilt3DCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sample Client Reviews & Location */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <StaggerReveal>
          <div className="text-center">
            <Badge variant="gold">Sample Client Reviews — Portfolio Demo Content</Badge>
            <h2 className="mt-3 font-editorial text-4xl text-text-primary">
              Words from Our Guests
            </h2>
          </div>
        </StaggerReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <StaggerReveal key={review.name} delay={idx * 0.08}>
              <div className="glass-light flex h-full flex-col justify-between rounded-3xl p-7">
                <div>
                  <div className="flex gap-1 text-accent-subtle">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 font-editorial text-2xl italic leading-relaxed text-text-primary">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-border-subtle pt-3 text-xs">
                  <p className="font-semibold text-text-primary">{review.name}</p>
                  <p className="text-text-muted">{review.treatment}</p>
                </div>
              </div>
            </StaggerReveal>
          ))}
        </div>

        {/* Dark Velvet CTA Banner */}
        <div className="glass-dark mt-16 grid gap-8 rounded-3xl p-8 text-bg-primary md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-subtle">
              Visit the Sanctuary
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-bg-primary sm:text-4xl">
              {settings.studioName} Atelier
            </h2>
            <div className="mt-5 space-y-2.5 text-sm text-bg-primary/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-subtle" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-subtle" />
                <div>
                  <p>
                    Tue – Fri:{' '}
                    {tueHours?.isOpen
                      ? `${formatTime12h(tueHours.startTime)} – ${formatTime12h(tueHours.endTime)}`
                      : 'Closed'}
                  </p>
                  <p>
                    Sat – Sun:{' '}
                    {satHours?.isOpen
                      ? `${formatTime12h(satHours.startTime)} – ${formatTime12h(satHours.endTime)}`
                      : 'Closed'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-accent-subtle/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-accent-subtle" />
              WhatsApp Concierge
            </a>
            <Link
              to="/book"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-aurelia-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0C] hover:opacity-90 transition-opacity"
            >
              Reserve Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
