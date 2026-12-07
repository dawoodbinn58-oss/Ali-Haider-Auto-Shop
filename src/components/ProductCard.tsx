import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Eye, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { buildProductOrderWhatsAppUrl, formatPKR } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const discountPercent =
    product.originalPricePKR && product.originalPricePKR > product.pricePKR
      ? Math.round(((product.originalPricePKR - product.pricePKR) / product.originalPricePKR) * 100)
      : null;

  const handleAdd = () => {
    addToCart(product, 1, product.materials[0], product.colors[0]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-xl"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={`${product.name} - ${product.categoryLabel}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-neutral-950/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-amber-400 uppercase backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-black">
              SAVE {discountPercent}%
            </span>
          )}
        </div>

        {/* Sample Price Pill */}
        {product.isSamplePrice && (
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-sm">
            Sample Price
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[11px] font-semibold tracking-wider text-amber-600 uppercase">
          {product.categoryLabel}
        </span>

        <Link to={`/product/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-display line-clamp-2 text-sm font-bold text-neutral-900 transition-colors group-hover:text-amber-600 sm:text-base">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
          {product.shortDescription}
        </p>

        {/* Pricing */}
        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="font-display text-lg font-extrabold text-neutral-950">
            {formatPKR(product.pricePKR)}
          </span>
          {product.originalPricePKR && product.originalPricePKR > product.pricePKR && (
            <span className="text-xs font-medium text-neutral-400 line-through">
              {formatPKR(product.originalPricePKR)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </Link>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-neutral-950 text-white hover:bg-amber-400 hover:text-black'
            }`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>

          <a
            href={buildProductOrderWhatsAppUrl(
              product,
              1,
              product.materials[0],
              product.colors[0],
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </motion.article>
  );
}
