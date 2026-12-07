import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ProductGrid } from '../components/ProductGrid';
import { useCart } from '../context/CartContext';
import { BUSINESS_INFO } from '../data/business';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { useDocumentMeta } from '../utils/seo';
import { buildProductOrderWhatsAppUrl, formatPKR } from '../utils/whatsapp';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart } = useCart();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [carModelInput, setCarModelInput] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setSelectedMaterial(product.materials[0] || '');
      setSelectedColor(product.colors[0] || '');
      setQuantity(1);
      setCarModelInput('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  useDocumentMeta({
    title: product
      ? `${product.name} | Ali Haider Auto Studio Multan`
      : 'Product Not Found | Ali Haider Auto Studio',
    description: product
      ? `${product.shortDescription} Sample price ${formatPKR(product.pricePKR)} at Ali Haider Auto Studio, Multan.`
      : 'Browse Toyota Hiace High Roof seat covers and passenger van poshish at Ali Haider Auto Studio.',
  });

  if (!product) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-extrabold text-neutral-950">
            Product Not Found
          </h1>
          <p className="mt-3 text-sm text-neutral-600">
            The requested product could not be located in our current catalog.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-6 py-3 text-xs font-bold text-white hover:bg-amber-400 hover:text-black"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Shop
          </Link>
        </div>
      </PageTransition>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured),
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedMaterial, selectedColor);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <PageTransition>
      <div className="bg-white">
        {/* Breadcrumb */}
        <div className="border-b border-neutral-200 bg-neutral-50">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs text-neutral-500 sm:px-6 lg:px-8">
            <Link to="/" className="hover:text-neutral-950">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/shop" className="hover:text-neutral-950">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to={`/shop?category=${product.category}`}
              className="hover:text-neutral-950"
            >
              {product.categoryLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-semibold text-neutral-900">{product.name}</span>
          </div>
        </div>

        {/* Main Product Section */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Gallery Column */}
            <div className="lg:col-span-6">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                <motion.img
                  key={product.images[activeImageIndex]}
                  initial={{ opacity: 0.5, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  src={product.images[activeImageIndex]}
                  alt={`${product.name} view ${activeImageIndex + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-neutral-950/90 px-3 py-1 text-xs font-bold text-amber-400 uppercase">
                    {product.badge}
                  </span>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {product.images.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`aspect-[4/3] overflow-hidden rounded-xl border-2 transition ${
                        idx === activeImageIndex
                          ? 'border-amber-500 shadow-md'
                          : 'border-neutral-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Column */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-amber-100 px-2.5 py-1 font-bold text-amber-900 uppercase">
                  {product.categoryLabel}
                </span>
                <span className="text-neutral-400">SKU: {product.sku}</span>
              </div>

              <h1 className="font-display mt-3 text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                {product.name}
              </h1>

              {/* Price Block */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-neutral-950">
                  {formatPKR(product.pricePKR)}
                </span>
                {product.originalPricePKR && product.originalPricePKR > product.pricePKR && (
                  <span className="text-base font-medium text-neutral-400 line-through">
                    {formatPKR(product.originalPricePKR)}
                  </span>
                )}
                {product.isSamplePrice && (
                  <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-900">
                    Sample Price — Confirm Live Rate on WhatsApp
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                {product.description}
              </p>

              {/* Available Materials */}
              <div className="mt-6">
                <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase">
                  Available Materials
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.materials.map((material) => (
                    <button
                      key={material}
                      type="button"
                      onClick={() => setSelectedMaterial(material)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        selectedMaterial === material
                          ? 'border-neutral-950 bg-neutral-950 text-amber-400'
                          : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      {material}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color / Finish Options */}
              {product.colors.length > 0 && (
                <div className="mt-5">
                  <label className="text-xs font-bold tracking-wider text-neutral-800 uppercase">
                    Color / Stitching Trim
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                          selectedColor === color
                            ? 'border-amber-500 bg-amber-50 text-neutral-950'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Compatible Car Models */}
              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-900 uppercase">
                  <Car className="h-4 w-4 text-amber-600" />
                  Hiace Fitment &amp; Seat Layout
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {product.compatibleCars.map((car) => (
                    <span
                      key={car}
                      className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs text-neutral-700"
                    >
                      {car}
                    </span>
                  ))}
                </div>
                <div className="mt-3">
                  <input
                    type="text"
                    value={carModelInput}
                    onChange={(e) => setCarModelInput(e.target.value)}
                    placeholder="Optional: Hiace model year and seat-row details for your WhatsApp quote"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-neutral-300 bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-3 text-neutral-700 hover:text-black"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 text-center text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3.5 py-3 text-neutral-700 hover:text-black"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition ${
                    addedFeedback
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-950 text-white hover:bg-amber-400 hover:text-black'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>

              <a
                href={buildProductOrderWhatsAppUrl(
                  product,
                  quantity,
                  selectedMaterial,
                  selectedColor,
                  carModelInput,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp ({formatPKR(product.pricePKR * quantity)})
              </a>

              {/* Craftsmanship Notes */}
              <div className="mt-6 space-y-2 border-t border-neutral-200 pt-5">
                {product.craftsmanshipNotes.map((note) => (
                  <div key={note} className="flex items-center gap-2 text-xs text-neutral-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{note}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-1 text-xs text-neutral-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-neutral-700" />
                  <span>
                    Studio installation available at {BUSINESS_INFO.location.englishLine}, Multan.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="border-t border-neutral-200 bg-neutral-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display mb-8 text-2xl font-extrabold text-neutral-950">
              You May Also Like
            </h2>
            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
