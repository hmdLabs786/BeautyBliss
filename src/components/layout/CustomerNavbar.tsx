import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShieldCheck, Sparkles, X } from 'lucide-react';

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
    `text-sm tracking-wide transition-colors ${
      isActive ? 'text-accent-primary-hover font-medium' : 'text-text-muted hover:text-text-primary'
    }`;

  return (
    <div className="sticky top-0 z-40">
      {/* Top Demo Banner */}
      <div className="border-b border-border-subtle bg-bg-secondary/95 px-4 py-1.5 text-center text-[11px] tracking-wide text-text-muted">
        <span>
          Portfolio Demonstration — Fictional Luxury Studio Concept by{' '}
          <strong className="font-medium text-text-primary">Sitely Digital Studio, Karachi</strong>
        </span>
        <span className="mx-2 text-border-subtle">|</span>
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 font-medium text-accent-primary-hover hover:underline"
        >
          <ShieldCheck className="h-3 w-3" />
          Admin Dashboard
        </Link>
      </div>

      {/* Main Header */}
      <header className="border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <Sparkles className="h-5 w-5 text-accent-subtle" />
            <span className="font-editorial text-2xl font-semibold tracking-tight text-text-primary">
              BeautyBliss
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/staff" className={navLinkClass}>
              Our Specialists
            </NavLink>
            <NavLink to="/lookup" className={navLinkClass}>
              Find Booking
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden sm:inline-flex rounded-full bg-accent-primary px-5 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-accent-primary-hover transition-colors"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-full border border-border-subtle p-2 text-text-primary hover:bg-bg-secondary md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-border-subtle bg-bg-primary px-6 py-5 md:hidden">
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
                className="mt-2 inline-flex justify-center rounded-full bg-accent-primary px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-accent-primary-hover transition-colors"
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
