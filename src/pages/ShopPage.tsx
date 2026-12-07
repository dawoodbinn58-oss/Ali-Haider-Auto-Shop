import { useEffect, useMemo, useState } from 'react';
import { ArrowDownWideNarrow, Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ProductGrid } from '../components/ProductGrid';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../utils/seo';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
type PriceRangeOption = 'all' | 'under-25k' | '25k-45k' | 'above-45k';

const INITIAL_VISIBLE_COUNT = 8;
const LOAD_MORE_STEP = 4;

export function ShopPage() {
  useDocumentMeta({
    title: 'Shop Hiace High Roof Seat Covers & Poshish | Ali Haider Auto Studio',
    description:
      'Browse Toyota Hiace High Roof seat covers, custom seat poshish, passenger van upholstery, and high roof interior decoration in Multan.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [onlyDiscounted, setOnlyDiscounted] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    const q = searchParams.get('q') || '';
    setSelectedCategory(cat);
    setSearchQuery(q);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange('all');
    setOnlyDiscounted(false);
    setSortBy('featured');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (onlyDiscounted && !(product.originalPricePKR && product.originalPricePKR > product.pricePKR)) {
        return false;
      }

      if (priceRange === 'under-25k' && product.pricePKR >= 25000) return false;
      if (priceRange === '25k-45k' && (product.pricePKR < 25000 || product.pricePKR > 45000)) {
        return false;
      }
      if (priceRange === 'above-45k' && product.pricePKR <= 45000) return false;

      if (q) {
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesCat = product.categoryLabel.toLowerCase().includes(q);
        const matchesCar = product.compatibleCars.some((car) => car.toLowerCase().includes(q));
        const matchesMat = product.materials.some((mat) => mat.toLowerCase().includes(q));
        return matchesName || matchesCat || matchesCar || matchesMat;
      }

      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.pricePKR - b.pricePKR);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.pricePKR - a.pricePKR);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return sorted;
  }, [selectedCategory, searchQuery, priceRange, onlyDiscounted, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <PageTransition>
      {/* Collection Banner */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/high-roof-seat-poshish-grey-pair.jpeg"
          alt="Passenger van seat upholstery design with stitched leather-look panels"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/40" />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-amber-400 uppercase">
            Made for Hiace High Roof
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Seat Poshish &amp; Van Upholstery
          </h1>
          <p className="mt-2 text-base font-medium text-amber-300 sm:text-lg">
            Toyota Hiace High Roof • Multan, Pakistan
          </p>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Explore custom seat covers, full seat poshish, passenger van upholstery, and coordinated
            roof and cabin trim. Hiace High Roof seat covers are PKR 59,000–60,000; custom poshish
            and full-cabin service prices are estimates based on your van layout.
          </p>
        </div>
      </section>

      {/* Filter & Product Grid Section */}
      <section className="bg-neutral-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pb-6">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === 'all'
                  ? 'bg-neutral-950 text-amber-400 shadow-sm'
                  : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
              }`}
            >
              All High Roof Services ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCategory === cat.slug
                    ? 'bg-neutral-950 text-amber-400 shadow-sm'
                    : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search, Filters & Sort Toolbar */}
          <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm md:grid-cols-12 md:items-center">
            {/* Search */}
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                placeholder="Search Hiace model, seat design, material..."
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pr-3 pl-10 text-xs text-neutral-900 focus:border-amber-500 focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            {/* Price Range Filter */}
            <div className="flex items-center gap-2 md:col-span-3">
              <Filter className="h-4 w-4 shrink-0 text-neutral-500" />
              <select
                aria-label="Filter by price range"
                value={priceRange}
                onChange={(e) => {
                  setPriceRange(e.target.value as PriceRangeOption);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-xs font-medium text-neutral-800 focus:border-amber-500 focus:outline-none sm:text-sm"
              >
                <option value="all">All Price Ranges (PKR)</option>
                <option value="under-25k">Under PKR 25,000</option>
                <option value="25k-45k">PKR 25,000 – 45,000</option>
                <option value="above-45k">Above PKR 45,000</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-2 md:col-span-3">
              <ArrowDownWideNarrow className="h-4 w-4 shrink-0 text-neutral-500" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-xs font-medium text-neutral-800 focus:border-amber-500 focus:outline-none sm:text-sm"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>

            {/* Discount Toggle / Reset */}
            <div className="flex items-center justify-between gap-2 md:col-span-2 md:justify-end">
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-neutral-700">
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(e) => {
                    setOnlyDiscounted(e.target.checked);
                    setVisibleCount(INITIAL_VISIBLE_COUNT);
                  }}
                  className="h-4 w-4 rounded border-neutral-300 accent-amber-500"
                />
                <span>On Sale</span>
              </label>

              <button
                type="button"
                onClick={resetFilters}
                title="Reset all filters"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-2 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-100 hover:text-black"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Results Count Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-amber-600" />
              <span>
                Showing <strong className="text-neutral-950">{visibleProducts.length}</strong> of{' '}
                <strong className="text-neutral-950">{filteredProducts.length}</strong> items
              </span>
            </div>
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-medium text-amber-900">
              Seat covers: PKR 59,000–60,000 • Custom services: estimate on WhatsApp
            </span>
          </div>

          {/* 4-Column Product Grid */}
          <ProductGrid
            products={visibleProducts}
            emptyMessage="Try clearing a filter or search for Hiace, High Roof, seat poshish, or a material."
          />

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-900 bg-neutral-950 px-8 py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-md transition hover:bg-amber-400 hover:text-black"
              >
                Load More Products ({filteredProducts.length - visibleProducts.length} remaining)
              </button>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
