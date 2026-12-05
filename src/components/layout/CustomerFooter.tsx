import React from 'react';
import { Link } from 'react-router-dom';

export const CustomerFooter: React.FC = () => {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/50 py-12 text-sm text-text-muted">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-editorial text-2xl font-semibold text-text-primary">BeautyBliss</p>
          <p className="mt-1">Plot 14-C, Block 4, Clifton, Karachi</p>
          <p className="mt-1 text-xs">
            Showcase project for <span className="text-text-primary font-medium">Sitely Digital Studio, Karachi</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/services" className="hover:text-text-primary transition-colors">
            Services
          </Link>
          <Link to="/staff" className="hover:text-text-primary transition-colors">
            Artisans
          </Link>
          <Link to="/book" className="hover:text-text-primary transition-colors">
            Book Appointment
          </Link>
          <Link to="/lookup" className="hover:text-text-primary transition-colors">
            Booking Lookup
          </Link>
          <Link
            to="/admin"
            className="text-accent-primary-hover font-medium hover:underline"
          >
            Admin Dashboard →
          </Link>
        </div>
      </div>
    </footer>
  );
};
