import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Sparkles } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { formatTime12h } from '../../utils/formatters';

export const CustomerFooter: React.FC = () => {
  const { settings } = useBeautyBliss();
  const waDigits = settings.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    'Hello BeautyBliss Concierge, I would like to inquire about an appointment.',
  )}`;

  const tueHours = settings.openingHours[2];
  const sunHours = settings.openingHours[0];

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60 text-sm text-text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-subtle" />
            <span className="font-editorial text-2xl font-semibold text-text-primary">
              {settings.studioName}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-text-muted">{settings.tagline}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-primary px-4 py-2 text-xs font-medium text-text-primary hover:border-accent-primary hover:text-accent-primary-hover transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-accent-primary" />
            WhatsApp Concierge
          </a>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary">
            Sanctuary
          </h3>
          <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-subtle" />
            <span>{settings.address}</span>
          </div>
          <p className="mt-2 text-xs">{settings.phone}</p>
          <p className="mt-1 text-xs">{settings.email}</p>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary">
            Studio Hours
          </h3>
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-accent-subtle" />
              <span>
                Tue – Fri:{' '}
                {tueHours?.isOpen
                  ? `${formatTime12h(tueHours.startTime)} – ${formatTime12h(tueHours.endTime)}`
                  : 'Closed'}
              </span>
            </div>
            <p className="pl-5">
              Sat – Sun:{' '}
              {sunHours?.isOpen
                ? `${formatTime12h(sunHours.startTime)} – ${formatTime12h(sunHours.endTime)}`
                : 'Closed'}
            </p>
            <p className="pl-5 text-text-muted/80">Monday: Studio Rest Day</p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-text-primary">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link to="/services" className="hover:text-text-primary transition-colors">
                Services Menu
              </Link>
            </li>
            <li>
              <Link to="/staff" className="hover:text-text-primary transition-colors">
                Our Specialists
              </Link>
            </li>
            <li>
              <Link to="/book" className="hover:text-text-primary transition-colors">
                Book Appointment
              </Link>
            </li>
            <li>
              <Link to="/lookup" className="hover:text-text-primary transition-colors">
                Find My Booking
              </Link>
            </li>
            <li>
              <Link to="/admin" className="font-medium text-accent-primary-hover hover:underline">
                Admin Dashboard →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-subtle px-6 py-4 text-center text-[11px] text-text-muted">
        {settings.demoDisclaimer}
      </div>
    </footer>
  );
};
