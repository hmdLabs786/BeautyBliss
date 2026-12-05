import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { ServiceCategory } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { MorphFilterTabs, StaggerReveal, Tilt3DCard } from '../../components/ui/MotionPrimitives';
import { formatDuration, formatPKR } from '../../utils/formatters';

const CATEGORY_TABS: Array<{ value: 'All' | ServiceCategory; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Bridal & Makeup', label: 'Bridal & Makeup' },
  { value: 'Skincare & Facials', label: 'Skincare & Facials' },
  { value: 'Hair & Styling', label: 'Hair & Styling' },
  { value: 'Nails & Spa', label: 'Nails & Spa' },
  { value: 'Wellness & Massage', label: 'Wellness & Massage' },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'duration';

export const Services: React.FC = () => {
  const { services } = useBeautyBliss();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const active = services.filter((s) => s.isActive);

    const byCatAndSearch = active.filter((s) => {
      const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    return [...byCatAndSearch].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
      if (sortBy === 'price-desc') return b.pricePKR - a.pricePKR;
      if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [services, selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="bg-alabaster-glow min-h-screen">
      {/* Dark Aurelia Header */}
      <section className="bg-[#0D0A0C] py-14 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <p className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-accent-subtle">
            Treatment Menu
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-bg-primary sm:text-6xl">
            Curated Services &amp; <span className="italic text-aurelia-gold">Rituals</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-bg-primary/70">
            Every ritual is performed in private, sound-softened suites using clinical-grade
            botanicals and bespoke artistry.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12">
        {/* Morphing Category Tabs & Search */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <MorphFilterTabs
            items={CATEGORY_TABS}
            activeValue={selectedCategory}
            onChange={setSelectedCategory}
            layoutId="servicesCategoryPill"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatments..."
                aria-label="Search treatments"
                className="min-h-[42px] w-full rounded-full border border-border-subtle bg-white/80 py-2 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none sm:w-56"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort treatments"
              className="min-h-[42px] rounded-full border border-border-subtle bg-white/80 px-4 py-2 text-xs text-text-primary focus:border-accent-primary focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration">Duration: Shortest First</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {filteredServices.length === 0 ? (
          <div className="glass-light mt-14 rounded-3xl p-12 text-center">
            <p className="font-editorial text-3xl text-text-primary">No matching treatments found</p>
            <p className="mt-2 text-sm text-text-muted">
              Try adjusting your search or clearing the category filter.
            </p>
            <Button variant="outline" className="mt-6" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => (
              <StaggerReveal key={service.id} delay={(idx % 3) * 0.06}>
                <Tilt3DCard className="glass-light flex h-full flex-col overflow-hidden rounded-3xl p-3.5">
                  <Link
                    to={`/services/${service.slug}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-secondary"
                  >
                    <EditorialImage
                      src={service.imageUrl}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-[#0D0A0C]/90 px-3 py-1 text-xs font-semibold text-accent-subtle">
                      {formatPKR(service.pricePKR)}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="muted" className="text-[10px]">
                        {service.category}
                      </Badge>
                      <span className="text-xs font-medium text-text-muted">
                        {formatDuration(service.durationMinutes)}
                      </span>
                    </div>

                    <Link to={`/services/${service.slug}`}>
                      <h2 className="mt-3 font-editorial text-2xl leading-snug text-text-primary hover:text-accent-primary transition-colors">
                        {service.name}
                      </h2>
                    </Link>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-text-muted">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-border-subtle pt-4">
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
                      >
                        Details →
                      </Link>
                      <Link
                        to={`/book?serviceId=${service.id}`}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#0D0A0C] px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bg-primary hover:bg-accent-primary transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </StaggerReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
