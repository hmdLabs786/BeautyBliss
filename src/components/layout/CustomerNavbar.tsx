import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { BrandMonogram } from '../ui/BrandMonogram';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/staff', label: 'Specialists' },
  { to: '/lookup', label: 'Find Booking' },
];

export const CustomerNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="sticky top-0 z-40">
      {/* Top Demo Banner */}
      <div className="border-b border-accent-subtle/15 bg-[#0D0A0C] px-4 py-1.5 text-center text-[10px] uppercase tracking-[0.18em] text-bg-primary/65">
        <span>
          Portfolio Showcase —{' '}
          <strong className="font-semibold text-bg-primary">Sitely Digital Studio</strong>
        </span>
        <span className="mx-2 text-bg-primary/25">|</span>
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 font-semibold text-accent-subtle hover:underline"
        >
          <ShieldCheck className="h-3 w-3" />
          Admin Console
        </Link>
      </div>

      {/* Floating Dark Glassmorphic Header */}
      <header className="border-b border-accent-subtle/20 bg-[#0D0A0C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6 py-3.5">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BrandMonogram light />
          </Link>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.end ? pathname === item.to : pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive ? 'text-[#0D0A0C]' : 'text-bg-primary/75 hover:text-bg-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="bg-aurelia-gold absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-full bg-aurelia-gold px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D0A0C] hover:opacity-90 transition-opacity"
            >
              Book Ritual
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent-subtle/35 text-bg-primary hover:bg-bg-velvet md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        {mobileOpen && (
          <div className="border-t border-accent-subtle/20 bg-[#0D0A0C]/95 px-6 py-6 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-2 text-xs uppercase tracking-[0.22em] ${
                      isActive ? 'text-accent-subtle font-semibold' : 'text-bg-primary/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full bg-aurelia-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D0A0C]"
              >
                Book Ritual
              </Link>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};
