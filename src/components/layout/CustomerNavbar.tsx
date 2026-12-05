import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const CustomerNavbar: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? 'text-accent-primary font-medium' : 'text-text-muted hover:text-text-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-accent-subtle" />
          <span className="font-editorial text-2xl font-semibold tracking-tight text-text-primary">
            BeautyBliss
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            Services
          </NavLink>
          <NavLink to="/staff" className={navLinkClass}>
            Artisans
          </NavLink>
          <NavLink to="/lookup" className={navLinkClass}>
            My Booking
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary/70 px-3.5 py-1.5 text-xs font-medium text-text-muted hover:border-accent-primary hover:text-text-primary transition-colors"
            title="Switch to Admin Dashboard"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-accent-subtle" />
            Admin Demo
          </Link>
          <Link
            to="/book"
            className="rounded-full bg-accent-primary px-5 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-accent-primary-hover transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
};
