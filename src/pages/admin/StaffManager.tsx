import React, { useState } from 'react';
import { Edit2, Plus, X } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { DayOfWeek, ServiceCategory, Staff, WorkingHours } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';

const DAYS: Array<{ day: DayOfWeek; label: string }> = [
  { day: 0, label: 'Sunday' },
  { day: 1, label: 'Monday' },
  { day: 2, label: 'Tuesday' },
  { day: 3, label: 'Wednesday' },
  { day: 4, label: 'Thursday' },
  { day: 5, label: 'Friday' },
  { day: 6, label: 'Saturday' },
];

const DEFAULT_SCHEDULE: Record<DayOfWeek, WorkingHours> = {
  0: { isOpen: true, startTime: '11:00', endTime: '20:00' },
  1: { isOpen: false, startTime: '10:00', endTime: '20:00' },
  2: { isOpen: true, startTime: '10:00', endTime: '20:00' },
  3: { isOpen: true, startTime: '10:00', endTime: '20:00' },
  4: { isOpen: true, startTime: '10:00', endTime: '20:00' },
  5: { isOpen: true, startTime: '10:00', endTime: '20:00' },
  6: { isOpen: true, startTime: '11:00', endTime: '21:00' },
};

export const StaffManager: React.FC = () => {
  const { staff, services, addStaff, updateStaff } = useBeautyBliss();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Staff | null>(null);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [experienceYears, setExperienceYears] = useState(5);
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [newSpecialty, setNewSpecialty] = useState('');
  const [serviceIds, setServiceIds] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(true);
  const [schedule, setSchedule] = useState<Record<DayOfWeek, WorkingHours>>(DEFAULT_SCHEDULE);

  const openAddModal = () => {
    setEditingMember(null);
    setName('');
    setRole('');
    setExperienceYears(5);
    setBio('');
    setAvatarUrl('');
    setSpecialties([]);
    setNewSpecialty('');
    setServiceIds([]);
    setIsActive(true);
    setSchedule(DEFAULT_SCHEDULE);
    setModalOpen(true);
  };

  const openEditModal = (m: Staff) => {
    setEditingMember(m);
    setName(m.name);
    setRole(m.role);
    setExperienceYears(m.experienceYears);
    setBio(m.bio);
    setAvatarUrl(m.avatarUrl);
    setSpecialties(m.specialties);
    setNewSpecialty('');
    setServiceIds(m.serviceIds);
    setIsActive(m.isActive);
    setSchedule(m.schedule);
    setModalOpen(true);
  };

  const toggleServiceId = (id: string) => {
    setServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const updateDaySchedule = (day: DayOfWeek, patch: Partial<WorkingHours>) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], ...patch },
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      role: role.trim(),
      experienceYears: Number(experienceYears),
      bio: bio.trim(),
      avatarUrl: avatarUrl.trim(),
      specialties,
      serviceIds,
      isActive,
      schedule,
    };

    if (editingMember) {
      updateStaff(editingMember.id, payload);
    } else {
      addStaff(payload);
    }
    setModalOpen(false);
  };

  const categories = Array.from(new Set(services.map((s) => s.category))) as ServiceCategory[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Specialists &amp; Hours
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Manage artisan profiles, assigned treatments, and weekly shift schedules.
          </p>
        </div>
        <Button onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Specialist
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {staff.map((m) => {
          const openDaysCount = DAYS.filter(({ day }) => m.schedule[day]?.isOpen).length;
          return (
            <Card key={m.id} className="flex flex-col justify-between gap-4 p-5">
              <div className="flex gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-bg-secondary">
                  <EditorialImage
                    src={m.avatarUrl}
                    alt={m.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-editorial text-xl font-semibold text-text-primary truncate">
                      {m.name}
                    </h2>
                    <Badge variant={m.isActive ? 'success' : 'muted'} className="text-[10px]">
                      {m.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-accent-primary-hover">{m.role}</p>
                  <p className="mt-1 text-xs text-text-muted">
                    {m.experienceYears} yrs exp · {m.serviceIds.length} treatments · {openDaysCount}{' '}
                    working days/wk
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle pt-3">
                <div className="flex flex-wrap gap-1">
                  {m.specialties.slice(0, 3).map((spec) => (
                    <Badge key={spec} variant="default" className="text-[10px]">
                      {spec}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" variant="outline" onClick={() => openEditModal(m)}>
                  <Edit2 className="h-3.5 w-3.5" />
                  Edit
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add / Edit Specialist Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingMember ? `Edit ${editingMember.name}` : 'Add Specialist'}
      >
        <form onSubmit={handleSave} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Role / Title"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 sm:items-end">
            <Input
              type="number"
              label="Experience (yrs)"
              min={1}
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              required
            />
            <Input
              label="Portrait URL"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
            />
            <div className="h-14 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
              <EditorialImage src={avatarUrl} alt="Preview" className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Bio
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-white/80 px-3 py-2 text-xs"
            />
          </div>

          {/* Specialties */}
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Specialties
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={newSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                placeholder="e.g. Balayage"
                className="flex-1 rounded-xl border border-border-subtle bg-white/80 px-3 py-2 text-xs"
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (!newSpecialty.trim()) return;
                  setSpecialties((prev) => [...prev, newSpecialty.trim()]);
                  setNewSpecialty('');
                }}
              >
                Add
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {specialties.map((spec, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-full bg-bg-secondary px-2.5 py-1 text-[11px]"
                >
                  {spec}
                  <button
                    type="button"
                    onClick={() => setSpecialties((prev) => prev.filter((_, i) => i !== idx))}
                    className="cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Assigned Treatments */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Assigned Treatments
            </p>
            <div className="mt-2 max-h-40 space-y-2 overflow-y-auto rounded-xl border border-border-subtle bg-white/60 p-3">
              {categories.map((cat) => (
                <div key={cat}>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-subtle">
                    {cat}
                  </p>
                  <div className="mt-1 grid gap-1 sm:grid-cols-2">
                    {services
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <label key={s.id} className="flex items-center gap-2 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={serviceIds.includes(s.id)}
                            onChange={() => toggleServiceId(s.id)}
                          />
                          <span className="truncate">{s.name}</span>
                        </label>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Working Hours */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Weekly Working Hours
            </p>
            <div className="mt-2 space-y-2 rounded-xl border border-border-subtle bg-white/60 p-3">
              {DAYS.map(({ day, label }) => {
                const wh = schedule[day];
                return (
                  <div key={day} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <label className="flex w-28 items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={wh.isOpen}
                        onChange={(e) => updateDaySchedule(day, { isOpen: e.target.checked })}
                      />
                      <span>{label}</span>
                    </label>
                    {wh.isOpen ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={wh.startTime}
                          onChange={(e) => updateDaySchedule(day, { startTime: e.target.value })}
                          className="rounded-lg border border-border-subtle bg-white px-2 py-1"
                        />
                        <span>–</span>
                        <input
                          type="time"
                          value={wh.endTime}
                          onChange={(e) => updateDaySchedule(day, { endTime: e.target.value })}
                          className="rounded-lg border border-border-subtle bg-white px-2 py-1"
                        />
                      </div>
                    ) : (
                      <span className="text-text-muted italic">Day Off</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Active Specialist
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingMember ? 'Save Changes' : 'Add Specialist'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
