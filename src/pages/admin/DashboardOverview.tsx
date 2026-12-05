import React from 'react';
import { Card } from '../../components/ui/Card';

export const DashboardOverview: React.FC = () => (
  <div>
    <h1 className="font-editorial text-3xl font-semibold text-text-primary">Dashboard Overview</h1>
    <p className="mt-1 text-sm text-text-muted">Studio performance &amp; daily summary.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      <Card>
        <p className="text-xs uppercase tracking-wider text-text-muted">Today&apos;s Bookings</p>
        <p className="mt-2 font-editorial text-3xl font-semibold text-text-primary">2</p>
      </Card>
      <Card>
        <p className="text-xs uppercase tracking-wider text-text-muted">Active Services</p>
        <p className="mt-2 font-editorial text-3xl font-semibold text-text-primary">5</p>
      </Card>
      <Card>
        <p className="text-xs uppercase tracking-wider text-text-muted">Artisans On Duty</p>
        <p className="mt-2 font-editorial text-3xl font-semibold text-text-primary">3</p>
      </Card>
    </div>
  </div>
);
