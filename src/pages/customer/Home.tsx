import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { ScrollReveal } from '../../components/ui/ScrollReveal';
import { formatDuration, formatPKR, formatTime12h } from '../../utils/formatters';

const MARQUEE_ITEMS = [
  'SIGNATURE BRIDAL COUTURE',
  'HYDRA-GLOW CLINICAL FACIALS',
  'MOROCCAN ROSE HAMMAM',
  'KERATIN & BALAYAGE ATELIER',
  'JAPANESE GEL ARTISTRY',
];

const CURATED_WORLDS = [
  {
    title: 'Bridal & Couture Makeup',
    startingPKR: 14000,
    category: 'Bridal & Makeup',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Clinical Skin & HydraFacials',
    startingPKR: 12500,
    category: 'Skincare & Facials',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Hair Color & Keratin',
    startingPKR: 4500,
    category: 'Hair & Styling',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Moroccan Spa & Nails',
    startingPKR: 5500,
    category: 'Wellness & Massage',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=75',
  },
];

const SAMPLE_REVIEWS = [
  {
    name: 'Areeba K.',
    treatment: 'Signature Hydra-Radiance Facial',
    quote:
      'The calmest atelier in Clifton. My skin looked luminous for days without a hint of redness.',
  },
  {
    name: 'Sana M.',
    treatment: 'Editorial Balayage & Silk Gloss',
    quote:
      'Maha understood the exact warm undertone I wanted. Effortless, quiet luxury from start to finish.',
  },
  {
    name: 'Zara H.',
    treatment: 'Luxury Bridal Couture Styling',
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
    <div className="bg-bg-primary text-text-primary">
      {/* 1. Cinematic 100vh Full-Bleed Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-bg-espresso text-bg-primary">
        <div className="absolute inset-0 overflow-hidden">
          <EditorialImage
            priority
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80"
            alt="BeautyBliss Karachi Bridal & Beauty Atelier"
            className="h-full w-full object-cover animate-ken-burns opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#110D0F]/90 via-[#110D0F]/65 to-[#110D0F]/95" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 border border-accent-subtle/50 bg-[#110D0F]/60 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-subtle">
              Clifton Block 4 · Karachi
            </div>

            <h1 className="mt-6 font-editorial text-4xl font-semibold leading-[0.98] tracking-tight text-bg-primary sm:text-6xl lg:text-7xl">
              Karachi&apos;s House of <br />
              <span className="font-poetic italic font-normal text-gold-metallic">
                Bridal Couture
              </span>{' '}
              &amp; Radiance.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-bg-primary/75 sm:text-base">
              An intimate sanctuary for luminous bridal artistry, clinical hydra-facials, and
              restorative Moroccan spa rituals—crafted with unhurried precision.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-accent-subtle/80 bg-accent-primary px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-bg-primary hover:bg-accent-primary-hover transition-colors"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center border border-bg-primary/30 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          </div>

          {/* Overlapping Secondary Portrait Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative ml-auto w-80 border border-accent-subtle/50 bg-bg-velvet p-2 shadow-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <EditorialImage
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=75"
                  alt="Couture Bridal Artistry"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pt-3 pb-1 text-center">
                <p className="text-[10px] uppercase tracking-[0.26em] text-accent-subtle">
                  Atelier Signature
                </p>
                <p className="font-poetic text-lg italic text-bg-primary">
                  Luminous, Skin-First Bridal Artistry
                </p>
              </div>
            </div>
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

      {/* 2. Continuous Infinite Gold Marquee */}
      <div className="overflow-hidden border-y border-accent-subtle/30 bg-bg-velvet py-3.5 text-accent-subtle">
        <div className="animate-editorial-marquee items-center gap-12 text-[11px] font-medium uppercase tracking-[0.28em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-12 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-bg-primary/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Curated Worlds / 4-Panel Visual Showcase */}
      <section id="curated-worlds" className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-primary">
                Curated Worlds
              </p>
              <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
                The Four Pillars
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-text-muted">
              Every discipline is led by a dedicated master artisan in private, sound-softened
              suites.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURATED_WORLDS.map((world, idx) => (
            <ScrollReveal key={world.title} delayMs={idx * 90}>
              <Link
                to="/services"
                className="group relative block aspect-[3/4] overflow-hidden border border-border-subtle bg-bg-espresso"
              >
                <EditorialImage
                  src={world.image}
                  alt={world.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110D0F]/95 via-[#110D0F]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-bg-primary">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-subtle">
                    From {formatPKR(world.startingPKR)}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-semibold leading-snug">
                    {world.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-bg-primary/80 group-hover:text-accent-subtle transition-colors">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. Signature Treatments Menu */}
      <section className="border-t border-border-subtle bg-bg-secondary/50 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-primary">
                  Signature Menu
                </p>
                <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
                  Featured Rituals
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-text-primary hover:text-accent-primary transition-colors"
              >
                View all {activeServiceCount} treatments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, idx) => (
              <ScrollReveal key={service.id} delayMs={idx * 80}>
                <article className="group flex h-full flex-col border border-border-subtle bg-bg-primary p-3 transition-colors hover:border-accent-subtle">
                  <Link
                    to={`/services/${service.slug}`}
                    className="relative aspect-[4/5] overflow-hidden bg-bg-secondary"
                  >
                    <EditorialImage
                      src={service.imageUrl}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 bg-bg-espresso/90 px-2.5 py-1 text-[11px] font-semibold text-accent-subtle">
                      {formatPKR(service.pricePKR)}
                    </span>
                  </Link>

                  <div className="mt-4 flex flex-1 flex-col px-1 pb-1">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-text-muted">
                      <span>{service.category}</span>
                      <span>{formatDuration(service.durationMinutes)}</span>
                    </div>

                    <Link to={`/services/${service.slug}`}>
                      <h3 className="mt-2 font-editorial text-2xl font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                        {service.name}
                      </h3>
                    </Link>

                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-text-muted">
                      {service.shortDescription}
                    </p>

                    <Link
                      to={`/book?serviceId=${service.id}`}
                      className="mt-4 inline-flex min-h-[44px] items-center justify-center bg-bg-espresso text-[11px] font-medium uppercase tracking-[0.2em] text-bg-primary hover:bg-accent-primary transition-colors"
                    >
                      Reserve Ritual
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Artisans & Stylists Spotlight (Dark Velvet) */}
      <section className="bg-bg-espresso py-20 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-bg-primary/15 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent-subtle">
                  The Artisans
                </p>
                <h2 className="mt-1 font-editorial text-4xl font-semibold text-bg-primary sm:text-5xl">
                  Master Specialists
                </h2>
              </div>
              <Link
                to="/staff"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-subtle hover:underline"
              >
                Full directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {activeStaff.map((member, idx) => (
              <ScrollReveal key={member.id} delayMs={idx * 90}>
                <div className="group flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden border border-accent-subtle/30 bg-bg-velvet">
                    <EditorialImage
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#110D0F]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 border border-accent-subtle/50 bg-[#110D0F]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent-subtle">
                      {member.experienceYears} Yrs Exp
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-editorial text-2xl font-semibold text-bg-primary">
                        {member.name}
                      </h3>
                      <p className="text-[11px] text-bg-primary/75">{member.role}</p>
                    </div>
                  </div>
                  <Link
                    to={`/book?staffId=${member.id}`}
                    className="mt-3 inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-subtle hover:text-bg-primary transition-colors"
                  >
                    Book with {member.name.split(' ')[0]} →
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sample Client Reviews */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <ScrollReveal>
          <div className="text-center">
            <Badge variant="gold">Sample Client Reviews — Portfolio Demo Content</Badge>
            <h2 className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
              Words from Our Guests
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, idx) => (
            <ScrollReveal key={review.name} delayMs={idx * 90}>
              <div className="flex h-full flex-col justify-between border border-border-subtle bg-white/70 p-7">
                <div>
                  <div className="flex gap-1 text-accent-subtle">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 font-poetic text-xl italic leading-relaxed text-text-primary">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-border-subtle pt-3 text-xs">
                  <p className="font-semibold text-text-primary">{review.name}</p>
                  <p className="text-text-muted">{review.treatment}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 7. Location & Direct Contact */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 pb-20">
        <div className="grid gap-8 border border-border-subtle bg-bg-secondary/70 p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-primary">
              Visit the Sanctuary
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-text-primary">
              {settings.studioName} — Clifton, Karachi
            </h2>
            <div className="mt-5 space-y-3 text-sm text-text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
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
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="w-full sm:w-auto min-h-[48px]">
                <MessageCircle className="h-4 w-4 text-accent-primary" />
                WhatsApp Concierge
              </Button>
            </a>
            <Link to="/book">
              <Button size="lg" className="w-full sm:w-auto min-h-[48px]">
                Reserve Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
