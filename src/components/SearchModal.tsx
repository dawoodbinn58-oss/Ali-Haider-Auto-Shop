import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { formatPKR } from '../utils/whatsapp';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.compatibleCars.some((c) => c.toLowerCase().includes(q)) ||
        p.materials.some((m) => m.toLowerCase().includes(q)),
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 text-white shadow-2xl"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSubmit} className="flex items-center border-b border-neutral-800 px-4 py-3.5">
              <Search className="mr-3 h-5 w-5 text-amber-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search seat covers, car poshish, Civic, Corolla, leather..."
                className="w-full bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="ml-2 rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="max-h-96 divide-y divide-neutral-900 overflow-y-auto p-3">
              <div className="px-2 pb-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                {query.trim() ? `Matching Items (${results.length})` : 'Popular Studio Solutions'}
              </div>

              {results.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-neutral-400">
                  No products matched "{query}". Try searching for "Leather", "Poshish", "Civic", or "Corolla".
                </div>
              ) : (
                results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3.5 rounded-xl p-2.5 transition hover:bg-neutral-900"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-14 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white">{product.name}</p>
                      <p className="text-xs text-neutral-400">{product.categoryLabel}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-amber-400">{formatPKR(product.pricePKR)}</p>
                      {product.isSamplePrice && (
                        <span className="text-[10px] tracking-wide text-neutral-500 uppercase">
                          Sample Price
                        </span>
                      )}
                    </div>
                  </Link>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800 bg-neutral-900/60 px-4 py-3">
              <span className="text-xs text-neutral-400">Press Enter to view all results in Shop</span>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
              >
                Browse Full Collection <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
