import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { LuxuryWebGLCanvas } from '../../components/ui/LuxuryWebGLCanvas';
import { StaggerReveal, Tilt3DCard } from '../../components/ui/MotionPrimitives';
import { formatDuration, formatPKR, formatTime12h } from '../../utils/formatters';

const HERO_SLIDES = [
  {
    tag: 'Signature Bridal Atelier',
    title: 'Royal Barat & Walima',
    italic: 'Bridal Couture',
    subtitle:
      'Skin-first airbrush complexion, custom lash artistry, and intricate dupatta architecture.',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80',
    ctaLink: '/services',
  },
  {
    tag: 'Clinical Aesthetics',
    title: 'Glass-Skin HydraFacial',
    italic: '& LED Therapy',
    subtitle:
      'Vortex exfoliation, botanical peptide infusion, and non-invasive luminosity.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=80',
    ctaLink: '/services',
  },
  {
    tag: 'Hair & Color Studio',
    title: 'Dimensional Balayage',
    italic: '& Keratin Silk',
    subtitle:
      'Hand-painted caramel & ash tones finished with ammonia-free bond-building gloss.',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80',
    ctaLink: '/services',
  },
];

const CATEGORY_STRIP = [
  {
    title: 'Bridal & Party Makeup',
    category: 'Bridal & Makeup',
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Clinical Skin & Facials',
    category: 'Skincare & Facials',
    image:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Hair Color & Keratin',
    category: 'Hair & Styling',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=75',
  },
  {
    title: 'Moroccan Spa & Nails',
    category: 'Wellness & Massage',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=75',
  },
];

export const Home: React.FC = () => {
  const { services, staff, settings } = useBeautyBliss();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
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
      {/* 1. Full-Screen (92vh) Edge-to-Edge Editorial Hero Slider */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#14090D] text-bg-primary">
        {/* Full-bleed Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <EditorialImage
            key={currentSlide.image}
            priority
            src={currentSlide.image}
            alt={currentSlide.title}
            className="h-full w-full object-cover transition-opacity duration-700 opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14090D]/95 via-[#3D0E1E]/65 to-[#14090D]/80" />
        </div>

        {/* Three.js 3D Silk & Liquid-Gold Bokeh Canvas */}
        <LuxuryWebGLCanvas />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 border border-accent-subtle/60 bg-[#14090D]/70 px-4 py-1.5 font-syne text-[10px] font-bold uppercase tracking-[0.26em] text-accent-subtle backdrop-blur-md">
              {currentSlide.tag}
            </span>

            <h1 className="mt-6 font-editorial text-5xl leading-[0.94] tracking-tight text-bg-primary sm:text-7xl lg:text-[5.5rem]">
              {currentSlide.title} <br />
              <span className="italic text-aurelia-gold">{currentSlide.italic}</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-bg-primary/80 sm:text-base">
              {currentSlide.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-aurelia-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#14090D] hover:opacity-90 transition-opacity"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={currentSlide.ctaLink}
                className="inline-flex min-h-[48px] items-center border border-accent-subtle/50 bg-[#14090D]/50 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-bg-primary backdrop-blur-md hover:border-accent-subtle hover:text-accent-subtle transition-colors"
              >
                Explore Menu
              </Link>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="mt-14 flex items-center justify-between border-t border-bg-primary/15 pt-6">
            <div className="font-syne text-xs font-bold tracking-[0.25em] text-accent-subtle">
              0{slideIdx + 1} <span className="text-bg-primary/40">/ 0{HERO_SLIDES.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="flex h-11 w-11 items-center justify-center border border-accent-subtle/40 bg-[#14090D]/70 text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="flex h-11 w-11 items-center justify-center border border-accent-subtle/40 bg-[#14090D]/70 text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Seamless 4-Column Category Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORY_STRIP.map((item) => (
          <Link
            key={item.title}
            to={`/services?category=${encodeURIComponent(item.category)}`}
            className="group relative aspect-[4/5] overflow-hidden border-b border-r border-accent-subtle/20 bg-[#14090D]"
          >
            <EditorialImage
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14090D]/95 via-[#14090D]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-syne text-[10px] font-bold uppercase tracking-[0.22em] text-accent-subtle">
                Explore Discipline
              </p>
              <h2 className="mt-1 font-editorial text-2xl text-bg-primary group-hover:text-accent-subtle transition-colors">
                {item.title}
              </h2>
            </div>
          </Link>
        ))}
      </section>

      {/* 3. Circular Studio Frame & Editorial Story */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-24">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
              {/* Spinning Gold Hairline Ring */}
              <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-accent-subtle/70" />
              <div className="h-[88%] w-[88%] overflow-hidden rounded-full border border-border-subtle bg-bg-secondary shadow-2xl">
                <EditorialImage
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=75"
                  alt="BeautyBliss Sanctuary Interior"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 right-4 bg-[#3D0E1E] px-4 py-2 text-center text-bg-primary shadow-lg border border-accent-subtle/50">
                <p className="font-syne text-xs font-bold text-accent-subtle">10+ Years</p>
                <p className="text-[10px] uppercase tracking-wider">Mastery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StaggerReveal>
              <p className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-accent-primary">
                The Atelier Philosophy
              </p>
              <h2 className="mt-2 font-editorial text-4xl leading-tight text-text-primary sm:text-6xl">
                We Redefine Your <span className="italic text-accent-primary">Radiance.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">
                Every appointment begins with an unhurried consultation in private suites—pairing
                clinical-grade botanicals, bespoke bridal artistry, and restorative rituals.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border-subtle pt-8">
                <div>
                  <p className="font-syne text-2xl font-bold text-text-primary sm:text-3xl">
                    1,200+
                  </p>
                  <p className="mt-1 text-xs text-text-muted">Brides Styled</p>
                </div>
                <div>
                  <p className="font-syne text-2xl font-bold text-text-primary sm:text-3xl">
                    {activeServiceCount}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">Signature Rituals</p>
                </div>
                <div>
                  <p className="font-syne text-2xl font-bold text-text-primary sm:text-3xl">
                    {activeStaff.length}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">Master Artisans</p>
                </div>
              </div>
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* 4. Interactive Bridal & Service Lookbook */}
      <section className="border-t border-border-subtle bg-bg-secondary/60 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-primary">
                Signature Lookbook
              </p>
              <h2 className="mt-1 font-editorial text-4xl text-text-primary sm:text-5xl">
                Featured Rituals
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-text-primary hover:text-accent-primary transition-colors"
            >
              View full menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, idx) => (
              <StaggerReveal key={service.id} delay={idx * 0.08}>
                <Tilt3DCard className="group relative aspect-[3/4] overflow-hidden border border-accent-subtle/30 bg-[#14090D]">
                  <EditorialImage
                    src={service.imageUrl}
                    alt={service.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14090D] via-[#14090D]/40 to-transparent" />

                  <span className="absolute top-3 right-3 bg-[#14090D]/90 px-3 py-1 text-xs font-semibold text-accent-subtle border border-accent-subtle/40">
                    {formatPKR(service.pricePKR)}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-bg-primary">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-subtle">
                      {service.category} · {formatDuration(service.durationMinutes)}
                    </p>
                    <Link to={`/services/${service.slug}`}>
                      <h3 className="mt-1 font-editorial text-2xl leading-snug text-bg-primary hover:text-accent-subtle transition-colors">
                        {service.name}
                      </h3>
                    </Link>
                    <Link
                      to={`/book?serviceId=${service.id}`}
                      className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center border border-accent-subtle/60 bg-[#3D0E1E]/90 text-[11px] font-semibold uppercase tracking-[0.18em] text-bg-primary hover:bg-aurelia-gold hover:text-[#14090D] transition-colors"
                    >
                      Reserve Ritual
                    </Link>
                  </div>
                </Tilt3DCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Artisans Spotlight (Deep Velvet Crimson) */}
      <section className="bg-[#14090D] py-20 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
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

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {activeStaff.map((member, idx) => (
              <StaggerReveal key={member.id} delay={idx * 0.08}>
                <div className="group border border-accent-subtle/25 bg-[#3D0E1E]/30 p-2.5">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <EditorialImage
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14090D]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 bg-[#14090D]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-subtle border border-accent-subtle/40">
                      {member.experienceYears} Yrs Exp
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-editorial text-2xl text-bg-primary">{member.name}</h3>
                      <p className="text-[11px] text-bg-primary/75">{member.role}</p>
                    </div>
                  </div>
                  <Link
                    to={`/book?staffId=${member.id}`}
                    className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-subtle hover:bg-[#3D0E1E] transition-colors"
                  >
                    Book with {member.name.split(' ')[0]} →
                  </Link>
                </div>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Location & Direct Contact */}
      <section className="mx-auto max-w-6xl px-5 sm:px-6 py-20">
        <div className="grid gap-8 border border-accent-subtle/40 bg-[#3D0E1E] p-8 text-bg-primary md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="font-syne text-[11px] font-bold uppercase tracking-[0.24em] text-accent-subtle">
              Visit the Sanctuary
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-bg-primary sm:text-4xl">
              {settings.studioName} Atelier
            </h2>
            <div className="mt-5 space-y-2.5 text-sm text-bg-primary/80">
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
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-accent-subtle/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-accent-subtle" />
              WhatsApp Concierge
            </a>
            <Link
              to="/book"
              className="inline-flex min-h-[48px] items-center justify-center bg-aurelia-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#14090D] hover:opacity-90 transition-opacity"
            >
              Reserve Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
