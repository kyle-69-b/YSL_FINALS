import { useState, useCallback } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import ProductCard from '@/Components/ProductCard';
import Pagination from '@/Components/Pagination';
import { router } from '@inertiajs/react';

export default function Shop({ products, filters, categories }) {
  const [search, setSearch] = useState(filters.search || '');
  const [category, setCategory] = useState(filters.category || '');
  const [sort, setSort] = useState(filters.sort || '');

  const applyFilters = useCallback(
    (overrides = {}) => {
      const params = {
        search: overrides.search ?? search,
        category: overrides.category ?? category,
        sort: overrides.sort ?? sort,
      };

      // Remove empty params
      Object.keys(params).forEach((key) => {
        if (!params[key]) delete params[key];
      });

      router.get('/shop', params, {
        preserveState: true,
        preserveScroll: true,
      });
    },
    [search, category, sort]
  );

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    // Debounced search
    clearTimeout(window.__searchTimer);
    window.__searchTimer = setTimeout(() => {
      applyFilters({ search: val });
    }, 400);
  };

  return (
    <MainLayout title="Shop">
      {/* Page Header */}
      <div className="py-20 px-[60px] pb-12 border-b border-border-gold">
        <h1 className="font-display text-[clamp(36px,5vw,68px)] font-light text-text-light">
          The Collection
        </h1>
        <p className="text-[11px] tracking-[0.1em] text-text-muted mt-2.5">
          Explore the complete YSL men's fragrance universe
        </p>
      </div>

      <div className="max-w-[1280px] mx-auto px-[60px] py-12">
        {/* Filters Bar */}
        <div className="flex items-center gap-4 flex-wrap pb-6 border-b border-border-gold mb-8">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search fragrances…"
              value={search}
              onChange={handleSearchChange}
              className="w-full bg-ysl-surface border border-border-gold text-text py-2.5 pl-10 pr-3 text-[10px] tracking-[0.08em] outline-none focus:border-gold transition-colors duration-300"
            />
          </div>

          {/* Category Filter */}
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              applyFilters({ category: e.target.value });
            }}
            className="bg-ysl-surface border border-border-gold text-text py-2.5 px-3.5 pr-9 text-[10px] tracking-[0.08em] outline-none appearance-none min-w-[150px] focus:border-gold transition-colors duration-300"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%237a7060' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
            }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              applyFilters({ sort: e.target.value });
            }}
            className="bg-ysl-surface border border-border-gold text-text py-2.5 px-3.5 pr-9 text-[10px] tracking-[0.08em] outline-none appearance-none min-w-[150px] focus:border-gold transition-colors duration-300"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%237a7060' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
            }}
          >
            <option value="">Default Sort</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

          {/* Results Count */}
          <span className="text-[9px] tracking-[0.2em] text-text-muted whitespace-nowrap">
            {products.total} {products.total === 1 ? 'result' : 'results'}
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-3 max-md:grid-cols-2">
          {products.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {products.data.length === 0 && (
          <div className="text-center py-24">
            <p className="font-display text-3xl text-text-muted mb-3">No fragrances found</p>
            <p className="text-[11px] text-text-muted tracking-[0.1em]">
              Try adjusting your filters
            </p>
          </div>
        )}

        {/* Pagination */}
        <Pagination links={products.links} />
      </div>
    </MainLayout>
  );
}
