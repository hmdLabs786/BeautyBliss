import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { formatDuration, formatPKR, formatTime12h } from '../../utils/formatters';

const SAMPLE_REVIEWS = [
  {
    name: 'Areeba K.',
    treatment: 'Signature Hydra-Radiance Facial',
    quote:
      'The calmest studio in Clifton. My skin looked luminous for days without a hint of redness.',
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
    <PageWrapper className="py-0">
      {/* 1. Asymmetric Editorial Hero */}
      <section className="grid items-center gap-12 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <Badge variant="gold" className="mb-5">
            Clifton Block 4 · Karachi
          </Badge>
          <h1 className="font-editorial text-5xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-6xl">
            Quiet Luxury, <br />
            <span className="italic font-normal text-accent-primary-hover">
              Bespoke Rituals.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-text-muted">
            A serene sanctuary in the heart of Clifton dedicated to clinical skin luminosity,
            lived-in hair artistry, and restorative Moroccan spa rituals.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/book">
              <Button size="lg">
                Book Your Ritual
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg">
                Explore Services
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border-subtle pt-6">
            <div>
              <p className="font-editorial text-2xl font-semibold text-text-primary">
                {activeServiceCount}+
              </p>
              <p className="text-xs text-text-muted">Curated Treatments</p>
            </div>
            <div>
              <p className="font-editorial text-2xl font-semibold text-text-primary">
                {activeStaff.length}
              </p>
              <p className="text-xs text-text-muted">Master Specialists</p>
            </div>
            <div>
              <p className="font-editorial text-2xl font-semibold text-text-primary">Clifton</p>
              <p className="text-xs text-text-muted">Karachi Sanctuary</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-secondary aspect-[4/5] max-h-[560px] w-full">
            <EditorialImage
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
              alt="BeautyBliss Editorial Beauty Sanctuary"
              fallbackLabel="BeautyBliss Editorial Sanctuary"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Studio Philosophy */}
      <section className="my-8 rounded-3xl border border-border-subtle bg-bg-secondary/70 px-8 py-14 text-center md:px-16">
        <Sparkles className="mx-auto mb-4 h-5 w-5 text-accent-subtle" />
        <h2 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
          Unhurried Artistry, Tailored to You
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
          At BeautyBliss, every appointment begins with an unhurried consultation. We pair
          clinical-grade botanicals with calm, private suites so you leave feeling restored—never
          rushed.
        </p>
      </section>

      {/* 3. Featured Services Showcase */}
      <section className="py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
              Signature Menu
            </p>
            <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary">
              Featured Rituals
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary-hover hover:underline"
          >
            View all {activeServiceCount} treatments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white/70 transition-colors hover:border-accent-primary/50"
            >
              <Link to={`/services/${service.slug}`} className="aspect-[4/3] overflow-hidden bg-bg-secondary">
                <EditorialImage
                  src={service.imageUrl}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <Badge variant="muted" className="w-fit text-[11px]">
                  {service.category}
                </Badge>
                <Link to={`/services/${service.slug}`}>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-text-primary group-hover:text-accent-primary-hover transition-colors">
                    {service.name}
                  </h3>
                </Link>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-text-muted">
                  {service.shortDescription}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3 text-xs">
                  <span className="font-medium text-text-primary">
                    {formatPKR(service.pricePKR)}
                  </span>
                  <span className="text-text-muted">{formatDuration(service.durationMinutes)}</span>
                </div>
                <Link to={`/book?serviceId=${service.id}`} className="mt-3">
                  <Button variant="secondary" size="sm" className="w-full">
                    Book Ritual
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Meet the Specialists Preview */}
      <section className="border-t border-border-subtle py-16">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
              The Artisans
            </p>
            <h2 className="mt-1 font-editorial text-4xl font-semibold text-text-primary">
              Meet Our Specialists
            </h2>
          </div>
          <Link
            to="/staff"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary-hover hover:underline"
          >
            View full profiles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activeStaff.map((member) => (
            <div
              key={member.id}
              className="flex flex-col rounded-2xl border border-border-subtle bg-white/60 p-5"
            >
              <div className="aspect-square overflow-hidden rounded-xl bg-bg-secondary">
                <EditorialImage
                  src={member.avatarUrl}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 font-editorial text-xl font-semibold text-text-primary">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-accent-primary-hover">{member.role}</p>
              <p className="mt-1 text-[11px] text-text-muted">
                {member.experienceYears} years experience
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {member.specialties.slice(0, 2).map((spec) => (
                  <Badge key={spec} variant="default" className="text-[10px]">
                    {spec}
                  </Badge>
                ))}
              </div>
              <Link to={`/book?staffId=${member.id}`} className="mt-4">
                <Button variant="outline" size="sm" className="w-full">
                  Book with {member.name.split(' ')[0]}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Client Testimonials (Sample Content) */}
      <section className="border-t border-border-subtle py-16">
        <div className="text-center">
          <Badge variant="gold">Sample Client Reviews — Portfolio Demo Content</Badge>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-text-primary">
            Words from Our Guests
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-secondary/40 p-6"
            >
              <div>
                <div className="flex gap-1 text-accent-subtle">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 font-editorial text-lg italic leading-relaxed text-text-primary">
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

      {/* 6. Location, Hours & Direct Contact CTA */}
      <section className="mb-16 rounded-3xl border border-border-subtle bg-bg-secondary/60 p-8 md:p-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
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
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <MessageCircle className="h-4 w-4 text-accent-primary" />
                WhatsApp Concierge
              </Button>
            </a>
            <Link to="/book">
              <Button size="lg" className="w-full sm:w-auto">
                Reserve Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
