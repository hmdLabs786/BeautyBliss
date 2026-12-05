import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { ServiceCategory } from '../../types';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { formatDuration, formatPKR } from '../../utils/formatters';

const CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Hair & Styling',
  'Skincare & Facials',
  'Bridal & Makeup',
  'Nails & Spa',
  'Wellness & Massage',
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
    <PageWrapper>
      <div className="border-b border-border-subtle pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
          Treatment Menu
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
          Curated Services &amp; Rituals
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-text-muted">
          Every ritual is performed in private suites using clinical-grade botanicals and tailored
          to Karachi&apos;s climate.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-accent-primary text-white'
                  : 'border border-border-subtle bg-white/60 text-text-muted hover:border-accent-primary hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments..."
              aria-label="Search treatments"
              className="w-full rounded-full border border-border-subtle bg-white/80 py-2 pl-10 pr-4 text-xs text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none sm:w-56"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort treatments"
            className="rounded-full border border-border-subtle bg-white/80 px-4 py-2 text-xs text-text-primary focus:border-accent-primary focus:outline-none cursor-pointer"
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
        <div className="mt-14 rounded-3xl border border-border-subtle bg-bg-secondary/40 p-12 text-center">
          <p className="font-editorial text-2xl font-semibold text-text-primary">
            No matching treatments found
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Try adjusting your search or clearing the category filter.
          </p>
          <Button variant="outline" className="mt-6" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white/70 transition-colors hover:border-accent-primary/50"
            >
              <Link
                to={`/services/${service.slug}`}
                className="aspect-[4/3] overflow-hidden bg-bg-secondary"
              >
                <EditorialImage
                  src={service.imageUrl}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="muted" className="text-[11px]">
                    {service.category}
                  </Badge>
                  <span className="text-xs text-text-muted">
                    {formatDuration(service.durationMinutes)}
                  </span>
                </div>

                <Link to={`/services/${service.slug}`}>
                  <h2 className="mt-3 font-editorial text-2xl font-semibold text-text-primary group-hover:text-accent-primary-hover transition-colors">
                    {service.name}
                  </h2>
                </Link>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-text-muted">
                  {service.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-sm font-semibold text-text-primary">
                    {formatPKR(service.pricePKR)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link to={`/services/${service.slug}`}>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </Link>
                    <Link to={`/book?serviceId=${service.id}`}>
                      <Button size="sm">Book Now</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageWrapper>
  );
};
