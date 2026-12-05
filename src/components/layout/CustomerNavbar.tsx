import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { BrandMonogram } from '../ui/BrandMonogram';

export const CustomerNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-accent-subtle after:transition-all after:duration-300 ${
      isActive
        ? 'text-accent-subtle after:w-full'
        : 'text-bg-primary/80 hover:text-bg-primary after:w-0 hover:after:w-full'
    }`;

  return (
    <div className="sticky top-0 z-40">
      {/* Top Demo Banner */}
      <div className="border-b border-accent-subtle/20 bg-bg-espresso px-4 py-1.5 text-center text-[10px] uppercase tracking-[0.18em] text-bg-primary/70">
        <span>
          Portfolio Showcase — Fictional Luxury Atelier by{' '}
          <strong className="font-semibold text-bg-primary">Sitely Digital Studio, Karachi</strong>
        </span>
        <span className="mx-2 text-bg-primary/30">|</span>
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 font-semibold text-accent-subtle hover:underline"
        >
          <ShieldCheck className="h-3 w-3" />
          Admin Console
        </Link>
      </div>

      {/* Glassmorphic Dark Header */}
      <header className="border-b border-accent-subtle/30 bg-[#110D0F]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6 py-3.5">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BrandMonogram light />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/staff" className={navLinkClass}>
              Specialists
            </NavLink>
            <NavLink to="/lookup" className={navLinkClass}>
              Find Booking
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center border border-accent-subtle/70 bg-accent-primary px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-bg-primary hover:bg-accent-primary-hover transition-colors"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-accent-subtle/40 text-bg-primary hover:bg-bg-velvet md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-accent-subtle/20 bg-bg-espresso px-6 py-6 md:hidden">
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/services" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Services
              </NavLink>
              <NavLink to="/staff" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Our Specialists
              </NavLink>
              <NavLink to="/lookup" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Find Booking
              </NavLink>
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center border border-accent-subtle/70 bg-accent-primary px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-bg-primary hover:bg-accent-primary-hover transition-colors"
              >
                Book Appointment
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};
