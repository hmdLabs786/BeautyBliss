import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { formatDuration, formatPKR, formatTime12h } from '../../utils/formatters';

const MARQUEE_ITEMS = [
  'CLINICAL HYDRA-FACIALS',
  'BRIDAL COUTURE',
  'MOROCCAN HAMMAM',
  'LIVED-IN BALAYAGE',
  'JAPANESE GEL ARTISTRY',
  'BUCCAL SCULPTING',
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
      {/* 1. Magazine-Cover Split Hero */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-10 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 border border-border-subtle px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-subtle" />
              Clifton Block 4 · Karachi
            </div>

            <h1 className="mt-6 font-editorial text-5xl font-semibold leading-[0.95] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
              Quiet Luxury, <br />
              <span className="italic font-normal text-accent-primary-hover">
                Bespoke
              </span>{' '}
              Atelier.
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
              A private sanctuary in Clifton dedicated to clinical skin luminosity, lived-in hair
              artistry, and restorative Moroccan spa rituals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-bg-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-bg-primary hover:bg-accent-primary-hover transition-colors"
              >
                Book Your Ritual
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center border border-border-subtle px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-text-primary hover:border-text-primary transition-colors"
              >
                Explore Menu
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border-subtle pt-6">
              <div>
                <p className="font-editorial text-3xl font-semibold text-text-primary">
                  {activeServiceCount}+
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-text-muted">
                  Rituals
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-text-primary">
                  {activeStaff.length}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-text-muted">
                  Artisans
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-text-primary">Private</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-text-muted">
                  Suites
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Photography + Inset + Seal */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[580px] w-full overflow-hidden border border-border-subtle bg-bg-secondary">
              <EditorialImage
                priority
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
                alt="BeautyBliss Editorial Beauty Sanctuary"
                fallbackLabel="BeautyBliss Atelier"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping Secondary Detail Inset (Desktop/Tablet) */}
            <div className="hidden sm:block absolute -bottom-6 -left-6 w-40 border border-border-subtle bg-bg-primary p-1.5 shadow-lg">
              <div className="aspect-[3/4] overflow-hidden bg-bg-secondary">
                <EditorialImage
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=75"
                  alt="Clinical Skin Ritual"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Circular Studio Seal */}
            <div className="hidden md:flex absolute -top-5 -right-5 h-24 w-24 items-center justify-center rounded-full border border-accent-subtle bg-bg-primary/95 p-2 text-center shadow-sm">
              <span className="text-[8px] font-semibold uppercase tracking-[0.18em] leading-relaxed text-text-primary">
                Est. Clifton · Bespoke Atelier
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Marquee Strip */}
      <div className="overflow-hidden border-y border-border-subtle bg-bg-secondary/60 py-3.5">
        <div className="animate-editorial-marquee items-center gap-10 text-[11px] font-medium uppercase tracking-[0.28em] text-text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-accent-subtle">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Dark Espresso Sanctuary Manifesto */}
      <section className="bg-bg-espresso py-20 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-subtle">
                The Atelier Philosophy
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-normal leading-tight sm:text-5xl">
                &ldquo;True luxury is unhurried time, clinical precision, and a sanctuary that
                feels entirely your own.&rdquo;
              </h2>
            </div>

            <div className="grid gap-6 border-t border-bg-primary/15 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
                  01 · Private Suites
                </p>
                <p className="mt-1 text-xs leading-relaxed text-bg-primary/70">
                  Every facial and spa ritual takes place in sound-softened, candlelit suites.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
                  02 · Coastal-Climate Formulations
                </p>
                <p className="mt-1 text-xs leading-relaxed text-bg-primary/70">
                  Botanical peptides and ammonia-free glosses curated for Karachi&apos;s humidity.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
                  03 · Master Artisans
                </p>
                <p className="mt-1 text-xs leading-relaxed text-bg-primary/70">
                  Senior specialists with 6–11+ years of editorial and clinical experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Lookbook-Style Featured Treatments */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-subtle">
              Signature Menu
            </p>
            <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
              Featured Rituals
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-text-primary hover:text-accent-primary-hover transition-colors"
          >
            View all {activeServiceCount} treatments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <article key={service.id} className="group flex flex-col">
              <Link
                to={`/services/${service.slug}`}
                className="relative aspect-[4/5] overflow-hidden border border-border-subtle bg-bg-secondary"
              >
                <EditorialImage
                  src={service.imageUrl}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 bg-bg-primary/95 px-2.5 py-1 text-[11px] font-semibold text-text-primary">
                  {formatPKR(service.pricePKR)}
                </span>
              </Link>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-text-muted">
                  <span>{service.category}</span>
                  <span>{formatDuration(service.durationMinutes)}</span>
                </div>

                <Link to={`/services/${service.slug}`}>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-text-primary group-hover:text-accent-primary-hover transition-colors">
                    {service.name}
                  </h3>
                </Link>

                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-text-muted">
                  {service.shortDescription}
                </p>

                <Link
                  to={`/book?serviceId=${service.id}`}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-border-subtle text-[11px] font-semibold uppercase tracking-[0.18em] text-text-primary hover:bg-bg-espresso hover:text-bg-primary transition-colors"
                >
                  Reserve Ritual
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Interactive Specialist Spotlight */}
      <section className="border-t border-border-subtle bg-bg-secondary/40 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-subtle">
                The Artisans
              </p>
              <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
                Meet Our Specialists
              </h2>
            </div>
            <Link
              to="/staff"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-text-primary hover:text-accent-primary-hover transition-colors"
            >
              Full directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {activeStaff.map((member) => (
              <div key={member.id} className="group flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden border border-border-subtle bg-bg-secondary">
                  <EditorialImage
                    src={member.avatarUrl}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 bg-bg-espresso/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-bg-primary">
                    {member.experienceYears} Yrs Exp
                  </span>
                </div>
                <h3 className="mt-4 font-editorial text-2xl font-semibold text-text-primary">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-accent-primary-hover">{member.role}</p>
                <Link
                  to={`/book?staffId=${member.id}`}
                  className="mt-3 inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.15em] text-text-primary hover:text-accent-primary-hover transition-colors"
                >
                  Book with {member.name.split(' ')[0]} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sample Client Reviews */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <div className="text-center">
          <Badge variant="gold">Sample Client Reviews — Portfolio Demo Content</Badge>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
            Words from Our Guests
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between border border-border-subtle bg-white/60 p-7"
            >
              <div>
                <div className="flex gap-1 text-accent-subtle">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 font-editorial text-xl italic leading-relaxed text-text-primary">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-border-subtle pt-3 text-xs">
                <p className="font-semibold text-text-primary">{review.name}</p>
                <p className="text-text-muted">{review.treatment}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Location & Direct Contact */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 pb-20">
        <div className="grid gap-8 border border-border-subtle bg-bg-secondary/60 p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent-subtle">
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
