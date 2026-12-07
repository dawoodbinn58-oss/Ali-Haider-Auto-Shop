import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ProductGrid } from '../components/ProductGrid';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../utils/seo';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const SEAT_COVER_TABS = [
  { slug: 'all', label: 'All Seat Designs' },
  { slug: 'high-roof-seat-covers', label: 'Hiace High Roof Covers' },
  { slug: 'custom-seat-poshish', label: 'Custom Seat Poshish' },
  { slug: 'luxury-van-upholstery', label: 'Passenger Van Upholstery' },
];

export function SeatCoversPage() {
  useDocumentMeta({
    title: 'Toyota Hiace High Roof Seat Covers in Multan | Ali Haider Auto Studio',
    description:
      'Explore made-to-measure Toyota Hiace High Roof seat covers, custom seat poshish, leather-look finishes, breathable fabrics, and passenger van upholstery in Multan.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('category') || 'all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    if (SEAT_COVER_TABS.some((t) => t.slug === cat)) {
      setActiveTab(cat);
    }
  }, [searchParams]);

  const seatCoverProducts = useMemo(() => {
    const allowedSlugs = new Set([
      'high-roof-seat-covers',
      'custom-seat-poshish',
      'luxury-van-upholstery',
    ]);
    const q = query.trim().toLowerCase();

    return PRODUCTS.filter((p) => {
      if (!allowedSlugs.has(p.category)) return false;
      if (activeTab !== 'all' && p.category !== activeTab) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.compatibleCars.some((c) => c.toLowerCase().includes(q)) ||
          p.materials.some((m) => m.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [activeTab, query]);

  const selectTab = (slug: string) => {
    setActiveTab(slug);
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/high-roof-seat-poshish-red-black.jpeg"
          alt="High roof passenger van cabin with upholstered seats and blue curtains"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/40" />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            Toyota Hiace High Roof • Multan
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            High Roof Seat Covers &amp; Poshish
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300">
            Seat covers are patterned for your Hiace’s actual seat rows, headrests, and armrests.
            Choose leather-look or breathable fabric, panel design, and stitching details.
          </p>
        </div>
      </section>

      <section className="bg-neutral-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Tabs + Search */}
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {SEAT_COVER_TABS.map((tab) => (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => selectTab(tab.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeTab === tab.slug
                      ? 'bg-neutral-950 text-amber-400'
                      : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Hiace model, material, or stitching..."
                className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pr-3 pl-10 text-xs text-neutral-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <ProductGrid products={seatCoverProducts} />

          {/* Custom Model Callout */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                Need a Custom Design for Your Hiace High Roof?
              </h2>
              <p className="mt-1 text-xs text-neutral-400">
                Send your Hiace model year and a photo of the seat rows on WhatsApp. We’ll discuss
                the material, fitment, and a studio quote with you.
              </p>
            </div>
            <a
              href={buildGeneralWhatsAppUrl('I want to inquire about custom Toyota Hiace High Roof seat covers and poshish.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
