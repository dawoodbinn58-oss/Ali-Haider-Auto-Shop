import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
      {/* Background Image with Parallax-like Subtle Scale */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-0 -z-20"
      >
        <img
          src="/images/high-roof-seat-poshish-red-black.jpeg"
          alt="Passenger van cabin with upholstered seats and high roof interior trim"
          className="h-full w-full object-cover object-center opacity-50"
        />
      </motion.div>

      {/* Luxury Dark Gradient Overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950 via-transparent to-black/50" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-amber-300 uppercase backdrop-blur-sm"
          >
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            Toyota Hiace High Roof • Seat Poshish Specialists
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            High Roof Seat Poshish, <span className="text-amber-400">Made to Fit</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-xl"
          >
            Custom Hiace Seat Covers &amp; Passenger Van Upholstery in Multan
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400"
          >
            Seat-by-seat patterns, premium leather-look and breathable fabrics, clean stitching, and
            coordinated cabin finishing for Toyota Hiace High Roof passenger vans. Bring your van
            layout and choose a design that fits the way you travel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Explore High Roof Designs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Contact on WhatsApp
            </a>
          </motion.div>

          {/* Studio Location Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-neutral-300"
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span className="font-urdu text-sm text-neutral-200" dir="rtl">
                {BUSINESS_INFO.location.urduAddress}
              </span>
            </div>
            <div className="text-neutral-400">
              Call: <span className="font-semibold text-white">{BUSINESS_INFO.phones[0].display}</span>{' '}
              / <span className="font-semibold text-white">{BUSINESS_INFO.phones[1].display}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
