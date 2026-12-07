import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_INFO } from '../data/business';
import { useDocumentMeta } from '../utils/seo';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Ali Haider Auto Studio | Hiace High Roof Poshish in Multan',
    description:
      'Learn about Ali Haider Auto Studio in Multan, specializing in Toyota Hiace High Roof seat covers, custom seat poshish, and passenger van upholstery.',
  });

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <img
          src="/images/high-roof-seat-poshish-grey-pair.jpeg"
          alt="Ali Haider Auto Studio automotive interior craftsmanship"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/40" />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            About Us
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            {BUSINESS_INFO.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            A Multan studio focused on Toyota Hiace High Roof seat covers, custom seat poshish,
            and passenger van interior finishing.
          </p>
        </div>
      </section>

      {/* Story & Expertise */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
              High Roof Seat Poshish, Made Around Your Van
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Located at{' '}
              <span className="font-semibold text-neutral-900">
                {BUSINESS_INFO.location.englishLine}
              </span>
              , <strong className="text-neutral-950">{BUSINESS_INFO.name}</strong>               provides
              made-to-measure seat covers and upholstery for Toyota Hiace High Roof and passenger
              vans across Multan and surrounding areas. We focus on seat-row fit, clean stitching,
              practical materials, and careful installation.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Discuss your van’s model year and seating layout with us, then choose the material,
              color, panel design, and stitch finish. Matching ceiling lining, side panels, and
              armrests can be planned with the seats for a coordinated cabin.
            </p>

            <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <p className="text-xs font-bold tracking-wider text-amber-600 uppercase">
                Our Core Services &amp; Categories
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUSINESS_INFO.businessCategories.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-semibold text-neutral-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-neutral-200">
              <img
                src="/images/high-roof-seat-poshish-grey-single.jpeg"
                alt="Passenger van seat upholstery and coordinated cabin trim"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white">
              <h3 className="font-display text-lg font-bold text-amber-400">
                Visit Our Multan Workshop
              </h3>
              <div className="mt-4 space-y-3 text-xs text-neutral-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-urdu text-base text-white" dir="rtl">
                      {BUSINESS_INFO.location.urduAddress}
                    </p>
                    <p className="mt-0.5 text-neutral-400">
                      {BUSINESS_INFO.location.englishLine}, {BUSINESS_INFO.location.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    {BUSINESS_INFO.phones[0].display} | {BUSINESS_INFO.phones[1].display}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-black hover:bg-amber-300"
                >
                  Browse Shop <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            Why Customers Choose Us
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BUSINESS_INFO.whyChooseUs.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-sm font-bold text-neutral-950">{pillar.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
