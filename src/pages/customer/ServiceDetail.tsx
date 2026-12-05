import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Tilt3DCard } from '../../components/ui/MotionPrimitives';
import { formatDuration, formatPKR } from '../../utils/formatters';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services, staff } = useBeautyBliss();

  const service = services.find((s) => s.slug === slug && s.isActive);

  if (!service) {
    return (
      <div className="bg-alabaster-glow min-h-[70vh] px-5 py-16">
        <div className="glass-light mx-auto max-w-lg rounded-3xl p-10 text-center">
          <h1 className="font-editorial text-3xl text-text-primary">Treatment Not Found</h1>
          <p className="mt-2 text-sm text-text-muted">
            This ritual may have been updated or is currently unavailable.
          </p>
          <Link to="/services" className="mt-6 inline-block">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4" />
              Back to Services Menu
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const qualifiedStaff = staff.filter(
    (m) => m.isActive && m.serviceIds.includes(service.id),
  );

  return (
    <div className="bg-alabaster-glow min-h-screen pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-10">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Services
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Tilt3DCard className="glass-light overflow-hidden rounded-3xl p-3">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-bg-secondary">
                <EditorialImage
                  src={service.imageUrl}
                  alt={service.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </Tilt3DCard>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <Badge variant="gold" className="w-fit">
              {service.category}
            </Badge>
            <h1 className="mt-3 font-editorial text-4xl text-text-primary sm:text-5xl">
              {service.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-6 border-y border-border-subtle py-3 text-sm">
              <span className="font-syne text-lg font-bold text-text-primary">
                {formatPKR(service.pricePKR)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-text-muted">
                <Clock className="h-4 w-4 text-accent-primary" />
                {formatDuration(service.durationMinutes)}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
              {service.fullDescription}
            </p>

            {service.benefits.length > 0 && (
              <div className="mt-6">
                <h2 className="font-syne text-xs font-bold uppercase tracking-widest text-text-primary">
                  Key Ritual Benefits
                </h2>
                <ul className="mt-3 space-y-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8">
              <Link
                to={`/book?serviceId=${service.id}`}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0D0A0C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-bg-primary hover:bg-accent-primary transition-colors"
              >
                Book This Treatment
              </Link>
            </div>
          </div>
        </div>

        {/* Available Specialists */}
        <section className="mt-16 border-t border-border-subtle pt-12">
          <h2 className="font-editorial text-3xl text-text-primary">
            Available Specialists for This Ritual
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Choose your preferred artisan or select &ldquo;Any Available&rdquo; during booking.
          </p>

          {qualifiedStaff.length === 0 ? (
            <p className="mt-6 text-sm text-text-muted">
              No specialists are currently assigned to this ritual.
            </p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {qualifiedStaff.map((member) => (
                <div
                  key={member.id}
                  className="glass-light flex items-center gap-4 rounded-2xl p-4"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-bg-secondary">
                    <EditorialImage
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-editorial text-xl text-text-primary truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-text-muted truncate">{member.role}</p>
                    <Link
                      to={`/book?serviceId=${service.id}&staffId=${member.id}`}
                      className="mt-2 inline-block text-xs font-semibold text-accent-primary hover:underline"
                    >
                      Book with {member.name.split(' ')[0]} →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
