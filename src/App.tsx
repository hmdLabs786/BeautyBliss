import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { BeautyBlissProvider } from './context/BeautyBlissContext';

const RouteTitleUpdater: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'BeautyBliss | Luxury Beauty & Wellness Studio',
      '/services': 'Services | BeautyBliss',
      '/staff': 'Our Specialists | BeautyBliss',
      '/book': 'Book Appointment | BeautyBliss',
      '/lookup': 'Find Booking | BeautyBliss',
      '/admin': 'Admin Dashboard | BeautyBliss',
      '/admin/appointments': 'Appointments | BeautyBliss Admin',
      '/admin/schedule': 'Schedule Calendar | BeautyBliss Admin',
      '/admin/services': 'Services Catalog | BeautyBliss Admin',
      '/admin/staff': 'Specialists & Hours | BeautyBliss Admin',
      '/admin/settings': 'Studio Settings | BeautyBliss Admin',
      '/admin/logs': 'Activity Log | BeautyBliss Admin',
    };
    if (pathname.startsWith('/services/')) {
      document.title = 'Treatment Details | BeautyBliss';
    } else {
      document.title = titles[pathname] || 'BeautyBliss | Luxury Beauty & Wellness Studio';
    }
  }, [pathname]);
  return null;
};
import { CustomerNavbar } from './components/layout/CustomerNavbar';
import { CustomerFooter } from './components/layout/CustomerFooter';
import { AdminSidebar } from './components/layout/AdminSidebar';

import { Home } from './pages/customer/Home';
import { Services } from './pages/customer/Services';
import { ServiceDetail } from './pages/customer/ServiceDetail';
import { Staff } from './pages/customer/Staff';
import { BookAppointment } from './pages/customer/BookAppointment';
import { BookingLookup } from './pages/customer/BookingLookup';

const DashboardOverview = lazy(() =>
  import('./pages/admin/DashboardOverview').then((m) => ({ default: m.DashboardOverview })),
);
const AppointmentsManager = lazy(() =>
  import('./pages/admin/AppointmentsManager').then((m) => ({ default: m.AppointmentsManager })),
);
const ScheduleCalendar = lazy(() =>
  import('./pages/admin/ScheduleCalendar').then((m) => ({ default: m.ScheduleCalendar })),
);
const ServicesManager = lazy(() =>
  import('./pages/admin/ServicesManager').then((m) => ({ default: m.ServicesManager })),
);
const StaffManager = lazy(() =>
  import('./pages/admin/StaffManager').then((m) => ({ default: m.StaffManager })),
);
const BusinessSettings = lazy(() =>
  import('./pages/admin/BusinessSettings').then((m) => ({ default: m.BusinessSettings })),
);
const ActivityLogs = lazy(() =>
  import('./pages/admin/ActivityLogs').then((m) => ({ default: m.ActivityLogs })),
);

const CustomerLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
    <CustomerNavbar />
    <div className="flex-1">
      <Outlet />
    </div>
    <CustomerFooter />
  </div>
);

const AdminLayout: React.FC = () => (
  <div className="flex min-h-screen bg-bg-primary text-text-primary">
    <AdminSidebar />
    <main className="flex-1 p-6 pt-20 lg:p-8 lg:pt-8">
      <Suspense
        fallback={
          <div className="flex h-64 items-center justify-center text-xs uppercase tracking-widest text-text-muted">
            Loading Studio Console...
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </main>
  </div>
);

export function App() {
  return (
    <BeautyBlissProvider>
      <BrowserRouter>
        <RouteTitleUpdater />
        <Routes>
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/book" element={<BookAppointment />} />
            <Route path="/lookup" element={<BookingLookup />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="appointments" element={<AppointmentsManager />} />
            <Route path="schedule" element={<ScheduleCalendar />} />
            <Route path="services" element={<ServicesManager />} />
            <Route path="staff" element={<StaffManager />} />
            <Route path="settings" element={<BusinessSettings />} />
            <Route path="logs" element={<ActivityLogs />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BeautyBlissProvider>
  );
}

export default App;
