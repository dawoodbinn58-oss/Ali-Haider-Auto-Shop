import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-amber-400 to-amber-600 text-black">
                <span className="font-display text-sm font-extrabold">AH</span>
              </div>
              <div className="leading-tight">
                <span className="font-display block text-base font-extrabold text-white">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-amber-400 uppercase">
                  Multan • Pakistan
                </span>
              </div>
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-neutral-400">
              Specialists in Toyota Hiace High Roof seat covers, custom seat poshish, passenger van
              upholstery, and High Roof interior decoration in Multan, Pakistan.
            </p>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link to="/" className="transition hover:text-amber-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-amber-400">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link to="/seat-covers" className="transition hover:text-amber-400">
                  Hiace Seat Covers
                </Link>
              </li>
              <li>
                <Link to="/car-poshish" className="transition hover:text-amber-400">
                  High Roof Poshish
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-amber-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-amber-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link to={category.route} className="transition hover:text-amber-400">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-urdu text-sm text-white" dir="rtl">
                    {BUSINESS_INFO.location.urduAddress}
                  </p>
                  <p className="mt-0.5 text-neutral-400">
                    {BUSINESS_INFO.location.englishLine}, {BUSINESS_INFO.location.country}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <div className="flex flex-col gap-0.5">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.tel}
                      className="font-semibold text-neutral-200 hover:text-amber-400"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  WhatsApp: {BUSINESS_INFO.whatsapp.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-neutral-800/80 pt-6 text-center text-xs text-neutral-500 sm:flex-row">
          <p>
            © {currentYear} <span className="text-neutral-300">{BUSINESS_INFO.name}</span>. All
            rights reserved.
          </p>
          <p>All products PKR 59,000–60,000 • confirm fitment and booking details with the studio.</p>
        </div>
      </div>
    </footer>
  );
}
