import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Search, Star, Trash2, X } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { Service, ServiceCategory } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { formatDuration, formatPKR } from '../../utils/formatters';

const CATEGORIES: ServiceCategory[] = [
  'Hair & Styling',
  'Skincare & Facials',
  'Bridal & Makeup',
  'Nails & Spa',
  'Wellness & Massage',
];

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

export const ServicesManager: React.FC = () => {
  const { services, bookings, addService, updateService, deleteService, toggleServiceStatus } =
    useBeautyBliss();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ServiceCategory>('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Skincare & Facials');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [pricePKR, setPricePKR] = useState(8500);
  const [imageUrl, setImageUrl] = useState('');
  const [benefits, setBenefits] = useState<string[]>([]);
  const [newBenefit, setNewBenefit] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((s) => {
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [services, search, categoryFilter]);

  const openAddModal = () => {
    setEditingService(null);
    setName('');
    setCategory('Skincare & Facials');
    setShortDescription('');
    setFullDescription('');
    setDurationMinutes(60);
    setPricePKR(8500);
    setImageUrl('');
    setBenefits([]);
    setNewBenefit('');
    setIsActive(true);
    setIsFeatured(false);
    setModalOpen(true);
  };

  const openEditModal = (s: Service) => {
    setEditingService(s);
    setName(s.name);
    setCategory(s.category);
    setShortDescription(s.shortDescription);
    setFullDescription(s.fullDescription);
    setDurationMinutes(s.durationMinutes);
    setPricePKR(s.pricePKR);
    setImageUrl(s.imageUrl);
    setBenefits(s.benefits);
    setNewBenefit('');
    setIsActive(s.isActive);
    setIsFeatured(s.isFeatured);
    setModalOpen(true);
  };

  const handleAddBenefit = () => {
    const trimmed = newBenefit.trim();
    if (!trimmed) return;
    setBenefits((prev) => [...prev, trimmed]);
    setNewBenefit('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingService) {
      updateService(editingService.id, {
        name: name.trim(),
        category,
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim() || shortDescription.trim(),
        durationMinutes: Number(durationMinutes),
        pricePKR: Number(pricePKR),
        imageUrl: imageUrl.trim(),
        benefits,
        isActive,
        isFeatured,
      });
    } else {
      const baseSlug = toSlug(name);
      const uniqueSlug = services.some((s) => s.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
        : baseSlug;

      addService({
        slug: uniqueSlug,
        name: name.trim(),
        category,
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim() || shortDescription.trim(),
        durationMinutes: Number(durationMinutes),
        pricePKR: Number(pricePKR),
        imageUrl: imageUrl.trim(),
        benefits,
        isActive,
        isFeatured,
      });
    }

    setModalOpen(false);
  };

  const referencedBookingsCount = deleteTarget
    ? bookings.filter((b) => b.serviceId === deleteTarget.id).length
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-text-primary sm:text-4xl">
            Services Catalog
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Manage treatments, PKR pricing, and homepage featured status.
          </p>
        </div>
        <Button onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            className="w-full rounded-xl border border-border-subtle bg-white/80 py-2.5 pl-10 pr-4 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'All' | ServiceCategory)}
          className="rounded-xl border border-border-subtle bg-white/80 px-3.5 py-2.5 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
        >
          <option value="All">Category: All</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Services Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((s) => (
          <Card key={s.id} className="flex flex-col justify-between gap-4 p-5">
            <div className="flex gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-bg-secondary">
                <EditorialImage src={s.imageUrl} alt={s.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="muted" className="text-[10px]">
                    {s.category}
                  </Badge>
                  <Badge variant={s.isActive ? 'success' : 'rose'} className="text-[10px]">
                    {s.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  {s.isFeatured && (
                    <Badge variant="gold" className="text-[10px]">
                      Featured
                    </Badge>
                  )}
                </div>
                <h2 className="mt-1.5 font-editorial text-xl font-semibold text-text-primary truncate">
                  {s.name}
                </h2>
                <p className="text-xs text-text-muted">
                  {formatPKR(s.pricePKR)} · {formatDuration(s.durationMinutes)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleServiceStatus(s.id)}
                  className="rounded-full border border-border-subtle bg-white px-3 py-1 text-[11px] font-medium text-text-primary hover:border-accent-primary cursor-pointer"
                >
                  {s.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  type="button"
                  onClick={() => updateService(s.id, { isFeatured: !s.isFeatured })}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium cursor-pointer ${
                    s.isFeatured
                      ? 'border-accent-subtle bg-accent-subtle/15 text-accent-subtle'
                      : 'border-border-subtle bg-white text-text-muted'
                  }`}
                >
                  <Star className="h-3 w-3" />
                  {s.isFeatured ? 'Featured' : 'Feature'}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditModal(s)}
                  aria-label={`Edit ${s.name}`}
                  className="rounded-lg border border-border-subtle p-1.5 text-text-muted hover:text-text-primary cursor-pointer"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(s)}
                  aria-label={`Delete ${s.name}`}
                  className="rounded-lg border border-border-subtle p-1.5 text-text-muted hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Service Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Service' : 'Add New Service'}
      >
        <form onSubmit={handleSave} className="max-h-[75vh] space-y-4 overflow-y-auto pr-1">
          <Input
            label="Service Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5 sm:col-span-1">
              <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                className="rounded-xl border border-border-subtle bg-white/80 px-3 py-2.5 text-xs text-text-primary"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <Input
              type="number"
              label="Duration (min)"
              min={15}
              step={15}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              required
            />
            <Input
              type="number"
              label="Price (PKR)"
              min={500}
              step={500}
              value={pricePKR}
              onChange={(e) => setPricePKR(Number(e.target.value))}
              required
            />
          </div>

          <Input
            label="Short Description"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            required
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Full Editorial Description
            </label>
            <textarea
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-white/80 px-4 py-2 text-xs text-text-primary"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 sm:items-end">
            <div className="sm:col-span-2">
              <Input
                label="Image URL"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            <div className="h-16 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
              <EditorialImage src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Benefits */}
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Key Benefits
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={newBenefit}
                onChange={(e) => setNewBenefit(e.target.value)}
                placeholder="Add a benefit..."
                className="flex-1 rounded-xl border border-border-subtle bg-white/80 px-3 py-2 text-xs"
              />
              <Button type="button" size="sm" variant="secondary" onClick={handleAddBenefit}>
                Add
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {benefits.map((b, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-full bg-bg-secondary px-2.5 py-1 text-[11px]"
                >
                  {b}
                  <button
                    type="button"
                    onClick={() => setBenefits((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active on Website
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              Featured on Homepage
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingService ? 'Save Changes' : 'Create Service'}</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Service"
      >
        <p className="text-sm text-text-muted">
          Are you sure you want to delete{' '}
          <strong className="text-text-primary">{deleteTarget?.name}</strong>?
        </p>
        {referencedBookingsCount > 0 && (
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            Note: {referencedBookingsCount} existing booking(s) reference this treatment. Their
            historical price and name snapshots will remain intact.
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button
            className="bg-red-600 hover:bg-red-700"
            onClick={() => {
              if (deleteTarget) deleteService(deleteTarget.id);
              setDeleteTarget(null);
            }}
          >
            Delete Service
          </Button>
        </div>
      </Modal>
    </div>
  );
};
