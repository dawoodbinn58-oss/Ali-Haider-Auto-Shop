import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { SearchModal } from './SearchModal';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Hiace Seat Covers', to: '/seat-covers' },
  { label: 'High Roof Poshish', to: '/car-poshish' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-800/80 bg-neutral-950/95 text-white backdrop-blur-md">
        {/* Announcement Bar */}
        <div className="border-b border-amber-500/20 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 px-4 py-2 text-center">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs font-medium tracking-wide text-neutral-200">
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
              {BUSINESS_INFO.announcement}
            </span>
            <span className="hidden items-center gap-1.5 text-amber-400 md:inline-flex">
              <Phone className="h-3 w-3" />
              {BUSINESS_INFO.phones[0].display} | {BUSINESS_INFO.phones[1].display}
            </span>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-md shadow-amber-500/10 transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-sm font-extrabold tracking-tighter">AH</span>
            </div>
            <div className="leading-tight">
              <span className="font-display block text-sm font-extrabold tracking-wide text-white sm:text-base">
                ALI HAIDER
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.22em] text-amber-400 uppercase">
                Auto Studio
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-amber-400'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-amber-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-neutral-200 transition hover:border-amber-400/50 hover:text-amber-400"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact on WhatsApp"
              className="hidden items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500 hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping cart"
              className="relative rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-neutral-200 transition hover:border-amber-400/50 hover:text-amber-400"
            >
              <ShoppingBag className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[11px] font-bold text-black">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-neutral-200 transition hover:border-amber-400/50 hover:text-amber-400 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-neutral-800 bg-neutral-950 lg:hidden"
            >
              <nav className="flex flex-col space-y-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-amber-400/15 text-amber-400'
                          : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-3 flex flex-col gap-2 border-t border-neutral-800 pt-3">
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp: {BUSINESS_INFO.whatsapp.display}
                  </a>
                  <a
                    href={BUSINESS_INFO.phones[0].tel}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-neutral-200"
                  >
                    <Phone className="h-4 w-4 text-amber-400" />
                    Call: {BUSINESS_INFO.phones[0].display}
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
