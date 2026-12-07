import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { buildCartOrderWhatsAppUrl, formatPKR } from '../utils/whatsapp';

export function Cart() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, clearCart, totalItems, subtotal } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-neutral-950 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-amber-500" />
                <h2 className="font-display text-base font-bold text-neutral-950">
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-lg p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display text-base font-bold text-neutral-900">Your cart is empty</p>
                  <p className="mt-1.5 max-w-xs text-xs text-neutral-500">
                    Explore custom Hiace High Roof seat covers, passenger van upholstery, and cabin poshish.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="mt-5 rounded-xl bg-neutral-950 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-black"
                  >
                    Browse Collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedMaterial}-${item.selectedColor || ''}`}
                      className="flex gap-3.5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3"
                    >
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-200"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.product.slug}`}
                            onClick={closeCart}
                            className="line-clamp-2 text-xs font-bold text-neutral-900 hover:text-amber-600"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(
                                item.product.id,
                                item.selectedMaterial,
                                item.selectedColor,
                              )
                            }
                            aria-label={`Remove ${item.product.name}`}
                            className="rounded p-1 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-1 text-[11px] text-neutral-500">
                          {item.selectedMaterial}
                          {item.selectedColor ? ` • ${item.selectedColor}` : ''}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.selectedMaterial,
                                  item.quantity - 1,
                                  item.selectedColor,
                                )
                              }
                              className="p-1.5 text-neutral-600 hover:text-black"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.selectedMaterial,
                                  item.quantity + 1,
                                  item.selectedColor,
                                )
                              }
                              className="p-1.5 text-neutral-600 hover:text-black"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-xs font-extrabold text-neutral-950">
                            {formatPKR(item.product.pricePKR * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer / Totals */}
            {items.length > 0 && (
              <div className="border-t border-neutral-200 bg-neutral-50 px-5 py-4">
                <div className="mb-3 rounded-lg border border-amber-300/60 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                  Seat covers are PKR 59,000–60,000. Custom service estimates and fitting details are confirmed on WhatsApp.
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-600">
                    <span>Studio Fitting / Delivery</span>
                    <span className="text-xs font-medium text-neutral-500">Confirmed on WhatsApp</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-neutral-200 pt-2 text-base font-extrabold text-neutral-950">
                    <span>Estimated Total</span>
                    <span>{formatPKR(subtotal)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={buildCartOrderWhatsAppUrl(items, subtotal)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Proceed to WhatsApp Order
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-100"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
