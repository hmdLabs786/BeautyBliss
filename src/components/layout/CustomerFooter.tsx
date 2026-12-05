import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import { formatTime12h } from '../../utils/formatters';
import { BrandMonogram } from '../ui/BrandMonogram';

export const CustomerFooter: React.FC = () => {
  const { settings } = useBeautyBliss();
  const waDigits = settings.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    'Hello BeautyBliss Concierge, I would like to inquire about an appointment.',
  )}`;

  const tueHours = settings.openingHours[2];
  const sunHours = settings.openingHours[0];

  return (
    <footer className="border-t border-accent-subtle/20 bg-[#0D0A0C] text-sm text-bg-primary/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <BrandMonogram light />
          <p className="mt-4 text-xs leading-relaxed text-bg-primary/60">{settings.tagline}</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-accent-subtle/40 px-4 py-2 text-xs font-medium uppercase tracking-wider text-bg-primary hover:border-accent-subtle hover:text-accent-subtle transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-accent-subtle" />
            WhatsApp Concierge
          </a>
        </div>

        <div>
          <h3 className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-accent-subtle">
            Sanctuary
          </h3>
          <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-subtle" />
            <span>{settings.address}</span>
          </div>
          <p className="mt-2 text-xs">{settings.phone}</p>
          <p className="mt-1 text-xs">{settings.email}</p>
        </div>

        <div>
          <h3 className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-accent-subtle">
            Atelier Hours
          </h3>
          <div className="mt-4 space-y-1.5 text-xs">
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
            <p className="pl-5 text-bg-primary/45">Monday: Studio Rest Day</p>
          </div>
        </div>

        <div>
          <h3 className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-accent-subtle">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li>
              <Link to="/services" className="hover:text-bg-primary transition-colors">
                Services Menu
              </Link>
            </li>
            <li>
              <Link to="/staff" className="hover:text-bg-primary transition-colors">
                Our Specialists
              </Link>
            </li>
            <li>
              <Link to="/book" className="hover:text-bg-primary transition-colors">
                Book Appointment
              </Link>
            </li>
            <li>
              <Link to="/lookup" className="hover:text-bg-primary transition-colors">
                Find My Booking
              </Link>
            </li>
            <li>
              <Link to="/admin" className="font-medium text-accent-subtle hover:underline">
                Admin Console →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bg-primary/10 px-6 py-4 text-center text-[11px] text-bg-primary/50">
        {settings.demoDisclaimer}
      </div>
    </footer>
  );
};
