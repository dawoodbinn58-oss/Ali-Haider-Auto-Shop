import { CheckCircle2, MessageCircle, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ProductGrid } from '../components/ProductGrid';
import { BUSINESS_INFO } from '../data/business';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../utils/seo';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const POSHISH_SERVICES = [
  {
    title: 'Hiace High Roof Seat Poshish',
    desc: 'Seat-by-seat measurement, custom upholstery patterns, and matching headrests for your van’s layout.',
    icon: Sparkles,
  },
  {
    title: 'Passenger-Ready Seat Finishing',
    desc: 'Choose durable leather-look or breathable fabric, supportive foam options, and neat reinforced stitching.',
    icon: Wrench,
  },
  {
    title: 'High Roof Cabin Decoration',
    desc: 'Coordinate ceiling lining, side panels, armrests, and curtains with your custom seat design.',
    icon: ShieldCheck,
  },
];

export function CarPoshishPage() {
  useDocumentMeta({
    title: 'Hiace High Roof Seat Poshish & Interior Decoration | Ali Haider Auto Studio',
    description:
      'Custom Toyota Hiace High Roof seat poshish, passenger van upholstery, and matching cabin decoration in Multan, Pakistan.',
  });

  const poshishAndInteriorProducts = PRODUCTS.filter(
    (product) =>
      product.category === 'custom-seat-poshish' ||
      product.category === 'luxury-van-upholstery' ||
      product.category === 'high-roof-interior-trim',
  );

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/high-roof-seat-poshish-grey-pair.jpeg"
          alt="Coordinated passenger van seat upholstery and interior trim"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/35" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            Toyota Hiace High Roof • Custom Fit
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            High Roof Seat Poshish &amp; Cabin Design
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Custom seat covers and upholstery for Toyota Hiace High Roof vans, from the first seat
            row to matching cabin trim. Designs, materials, and final fit are confirmed around your
            vehicle’s layout at our Multan studio.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={buildGeneralWhatsAppUrl('I would like a quote for Toyota Hiace High Roof seat poshish and interior decoration.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-xs font-bold text-black transition hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" />
              Discuss Your Hiace Design
            </a>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {POSHISH_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 transition hover:border-amber-400/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-950 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display mt-4 text-lg font-bold text-neutral-950">
                    {srv.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* High Roof Poshish Catalog */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                Custom Seat &amp; Cabin Packages
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                High Roof Poshish &amp; Interior Finishing
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-600">
              <CheckCircle2 className="h-4 w-4 text-amber-500" />
              <span>Installed at {BUSINESS_INFO.location.englishLine}</span>
            </div>
          </div>

          <ProductGrid products={poshishAndInteriorProducts} />
        </div>
      </section>
    </PageTransition>
  );
}
