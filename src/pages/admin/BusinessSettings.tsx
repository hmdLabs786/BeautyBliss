import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { BusinessSettings as BusinessSettingsType, DayOfWeek, WorkingHours } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

const DAYS: Array<{ day: DayOfWeek; label: string }> = [
  { day: 0, label: 'Sunday' },
  { day: 1, label: 'Monday' },
  { day: 2, label: 'Tuesday' },
  { day: 3, label: 'Wednesday' },
  { day: 4, label: 'Thursday' },
  { day: 5, label: 'Friday' },
  { day: 6, label: 'Saturday' },
];

export const BusinessSettings: React.FC = () => {
  const { settings, updateSettings } = useBeautyBliss();
  const [form, setForm] = useState<BusinessSettingsType>(settings);
  const [dirty, setDirty] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const patchForm = (patch: Partial<BusinessSettingsType>) => {
    setForm((prev) => ({ ...prev, ...patch }));
    setDirty(true);
    setSavedBanner(false);
  };

  const patchHours = (day: DayOfWeek, patch: Partial<WorkingHours>) => {
    setForm((prev) => ({
      ...prev,
      openingHours: {
        ...prev.openingHours,
        [day]: { ...prev.openingHours[day], ...patch },
      },
    }));
    setDirty(true);
    setSavedBanner(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setDirty(false);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Studio Settings
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Configure studio contact details, booking rules, and weekly hours.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {dirty && <Badge variant="gold">Unsaved Changes</Badge>}
          <Button type="submit">Save Settings</Button>
        </div>
      </div>

      {savedBanner && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Studio settings saved and applied across Customer &amp; Admin views.</span>
        </div>
      )}

      {/* Studio Profile & Contact */}
      <Card className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-text-primary">
          Studio Profile &amp; Contact
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Studio Name"
            value={form.studioName}
            onChange={(e) => patchForm({ studioName: e.target.value })}
            required
          />
          <Input
            label="Tagline"
            value={form.tagline}
            onChange={(e) => patchForm({ tagline: e.target.value })}
          />
          <Input
            label="Karachi Address"
            value={form.address}
            onChange={(e) => patchForm({ address: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => patchForm({ email: e.target.value })}
            required
          />
          <Input
            label="Phone Number"
            value={form.phone}
            onChange={(e) => patchForm({ phone: e.target.value })}
          />
          <Input
            label="WhatsApp Number"
            value={form.whatsappNumber}
            onChange={(e) => patchForm({ whatsappNumber: e.target.value })}
          />
        </div>
      </Card>

      {/* Booking Rules */}
      <Card className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-text-primary">Booking Rules</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Slot Interval
            </label>
            <select
              value={form.slotIntervalMinutes}
              onChange={(e) => patchForm({ slotIntervalMinutes: Number(e.target.value) })}
              className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-sm"
            >
              {[15, 30, 45, 60].map((v) => (
                <option key={v} value={v}>
                  {v} minutes
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Buffer Between Rituals
            </label>
            <select
              value={form.bufferMinutes}
              onChange={(e) => patchForm({ bufferMinutes: Number(e.target.value) })}
              className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-sm"
            >
              {[0, 10, 15, 30].map((v) => (
                <option key={v} value={v}>
                  {v} minutes
                </option>
              ))}
            </select>
          </div>

          <Input
            type="number"
            label="Advance Booking Window (Days)"
            min={7}
            max={90}
            value={form.advanceBookingDays}
            onChange={(e) => patchForm({ advanceBookingDays: Number(e.target.value) })}
          />
        </div>

        <Input
          label="Cancellation Policy"
          value={form.cancellationPolicy}
          onChange={(e) => patchForm({ cancellationPolicy: e.target.value })}
        />
        <Input
          label="Demo Disclaimer"
          value={form.demoDisclaimer}
          onChange={(e) => patchForm({ demoDisclaimer: e.target.value })}
        />
      </Card>

      {/* Studio Weekly Opening Hours */}
      <Card className="space-y-4">
        <h2 className="font-editorial text-2xl font-semibold text-text-primary">
          Studio Weekly Opening Hours
        </h2>
        <div className="space-y-2.5">
          {DAYS.map(({ day, label }) => {
            const wh = form.openingHours[day];
            return (
              <div
                key={day}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-white/60 px-4 py-2.5 text-sm"
              >
                <label className="flex w-32 items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wh.isOpen}
                    onChange={(e) => patchHours(day, { isOpen: e.target.checked })}
                  />
                  <span className="font-medium text-text-primary">{label}</span>
                </label>

                {wh.isOpen ? (
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="time"
                      value={wh.startTime}
                      onChange={(e) => patchHours(day, { startTime: e.target.value })}
                      className="rounded-lg border border-border-subtle bg-white px-2.5 py-1.5"
                    />
                    <span>to</span>
                    <input
                      type="time"
                      value={wh.endTime}
                      onChange={(e) => patchHours(day, { endTime: e.target.value })}
                      className="rounded-lg border border-border-subtle bg-white px-2.5 py-1.5"
                    />
                  </div>
                ) : (
                  <span className="text-xs italic text-text-muted">Closed</span>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </form>
  );
};
