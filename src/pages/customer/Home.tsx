import React from 'react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export const Home: React.FC = () => {
  return (
    <PageWrapper>
      <section className="py-12 text-center">
        <Badge variant="gold" className="mb-4">Clifton, Karachi</Badge>
        <h1 className="font-editorial text-5xl font-semibold tracking-tight text-text-primary md:text-6xl">
          Editorial Beauty &amp; Holistic Wellness
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-text-muted">
          Bespoke facials, lived-in hair artistry, and bridal couture styling crafted in a serene
          sanctuary.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link to="/book">
            <Button size="lg">Reserve an Appointment</Button>
          </Link>
          <Link to="/services">
            <Button variant="outline" size="lg">Explore Services</Button>
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
};
