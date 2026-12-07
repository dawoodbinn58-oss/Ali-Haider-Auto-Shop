import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '../components/CategoryCard';
import { ContactForm } from '../components/ContactForm';
import { Hero } from '../components/Hero';
import { PageTransition } from '../components/PageTransition';
import { ProductGrid } from '../components/ProductGrid';
import { BUSINESS_INFO } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../utils/seo';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const WHY_ICONS = [ShieldCheck, Sparkles, Palette, Tag, Award];

export function HomePage() {
  useDocumentMeta({
    title: 'Hiace High Roof Seat Poshish in Multan | Ali Haider Auto Studio',
    description:
      'Ali Haider Auto Studio specializes in Toyota Hiace High Roof seat covers, custom seat poshish, passenger van upholstery, and high roof interior decoration in Multan, Pakistan.',
  });

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Categories Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                Explore Categories
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                High Roof Seat Poshish & Upholstery
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                Focused services for Toyota Hiace High Roof vans: custom seat covers, full seat
                poshish, passenger upholstery, and matching cabin trim.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-bold text-neutral-950 transition hover:text-amber-600"
            >
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products Section */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                Featured Collection
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Popular Hiace High Roof Designs
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                Hiace High Roof seat covers are PKR 59,000–60,000. Custom poshish and full-cabin
                service estimates depend on your van’s layout and requested work.
              </p>
              <p className="mt-2 text-xs text-neutral-500">
                Photos are design references; final patterns and colors are confirmed against your van.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-black"
            >
              Open Full Shop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <ProductGrid products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us? */}
      <section className="bg-neutral-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
              The Studio Standard
            </span>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Why Choose Ali Haider Auto Studio?
            </h2>
            <p className="mt-3 text-sm text-neutral-400">
              Dedicated craftsmanship, durable materials, and clean interior finishing in the heart
              of Multan.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BUSINESS_INFO.whyChooseUs.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 transition hover:border-amber-400/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. About Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 shadow-xl"
          >
            <img
              src="/images/high-roof-seat-poshish-grey-pair.jpeg"
              alt="Passenger van seats with coordinated upholstery and cabin trim"
              loading="lazy"
              className="h-80 w-full object-cover sm:h-[420px]"
            />
            <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/15 bg-black/80 p-4 text-white backdrop-blur-md">
              <p className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                High Roof Poshish • Multan
              </p>
              <p className="font-urdu mt-1 text-base" dir="rtl">
                {BUSINESS_INFO.location.urduAddress}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
              About Our Multan Studio
            </span>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
              Hiace High Roof Seat Poshish in Chowk Multan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              <strong className="text-neutral-950">{BUSINESS_INFO.name}</strong> is a local
              specialist High Roof seat-poshish studio located at{' '}
              <span className="font-semibold text-neutral-900">
                {BUSINESS_INFO.location.englishLine}
              </span>{' '}
              ({BUSINESS_INFO.location.city}, {BUSINESS_INFO.location.country}). We focus on Toyota
              Hiace High Roof and passenger vans, creating made-to-measure seat covers, custom
              upholstery, and coordinated cabin decoration.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {BUSINESS_INFO.businessCategories.map((cat) => (
                <div key={cat} className="flex items-center gap-2 text-xs font-semibold text-neutral-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-500" />
                  <span>{cat}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-black"
              >
                Learn More About Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/car-poshish"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-xs font-bold text-neutral-900 transition hover:border-neutral-950"
              >
                Explore High Roof Poshish
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                Get In Touch
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Visit or Contact Ali Haider Auto Studio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Have a Hiace model, seat layout, or custom design in mind? Call our Multan studio
                or send your van upholstery inquiry on WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                    <div>
                      <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">
                        Business Location
                      </p>
                      <p className="font-urdu mt-1 text-base font-semibold text-neutral-950" dir="rtl">
                        {BUSINESS_INFO.location.urduAddress}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-600">
                        {BUSINESS_INFO.location.englishLine}, {BUSINESS_INFO.location.country}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                    <div>
                      <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">
                        Phone Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-3">
                        {BUSINESS_INFO.phones.map((phone) => (
                          <a
                            key={phone.raw}
                            href={phone.tel}
                            className="text-sm font-bold text-neutral-950 hover:text-amber-600"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
                          WhatsApp Direct
                        </p>
                        <p className="text-sm font-extrabold text-emerald-950">
                          {BUSINESS_INFO.whatsapp.display}
                        </p>
                      </div>
                    </div>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                    >
                      Chat Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
