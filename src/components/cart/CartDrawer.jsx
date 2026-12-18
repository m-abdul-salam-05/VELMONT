import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { SITE_CONFIG } from '../../data/siteConfig';
import { formatPKR } from '../../utils/formatters';

export default function CartDrawer() {
  const isOpen = useStore((s) => s.isCartOpen);
  const closeCart = useStore((s) => s.closeCart);
  const cart = useStore((s) => s.cart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFree = Math.max(0, SITE_CONFIG.freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / SITE_CONFIG.freeShippingThreshold) * 100);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeCart}
            className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-full max-w-[430px] bg-[#FAF8F4] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5DFD5]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.6} />
                <h2 className="font-display text-sm font-medium uppercase tracking-[0.14em] text-[#1E1B18]">
                  Shopping Bag ({itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="p-2 -mr-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Free Shipping Indicator */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F3EFE8] border-b border-[#E5DFD5] space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#2C2723]">
                  <Truck className="w-3.5 h-3.5 text-[#8E6D45] shrink-0" strokeWidth={1.6} />
                  {remainingForFree > 0 ? (
                    <span>
                      Add <strong className="font-medium">{formatPKR(remainingForFree)}</strong> more for complimentary delivery.
                    </span>
                  ) : (
                    <span className="text-[#3F5B48] font-medium">
                      Your order qualifies for complimentary nationwide delivery.
                    </span>
                  )}
                </div>
                <div className="h-[2px] w-full bg-[#E5DFD5] overflow-hidden">
                  <div
                    className="h-full bg-[#8E6D45] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 border border-[#E5DFD5] bg-[#F3EFE8] flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-[#83796E]" strokeWidth={1.4} />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-display text-lg font-medium text-[#1E1B18]">
                      Your bag is empty
                    </p>
                    <p className="text-sm text-[#5C544B] max-w-xs">
                      Explore watches, leather wallets, eyewear, and thoughtfully boxed gift sets.
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="btn-primary mt-2"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5DFD5]">
                  {cart.map((item) => (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <Link
                        to={item.isGiftSet ? '/gift-sets' : `/products/${item.slug}`}
                        onClick={closeCart}
                        className="w-20 h-24 bg-[#F3EFE8] shrink-0 overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={item.isGiftSet ? '/gift-sets' : `/products/${item.slug}`}
                              onClick={closeCart}
                              className="text-sm font-medium text-[#1E1B18] hover:text-[#8E6D45] transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#83796E] hover:text-[#8A3D36] transition-colors shrink-0 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          {item.variant && (
                            <p className="text-[11px] text-[#83796E] mt-0.5">{item.variant}</p>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#D1C7B8] bg-[#FAF8F4]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#1E1B18] hover:bg-[#F3EFE8] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-[#1E1B18] hover:bg-[#F3EFE8] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-[#1E1B18] tabular-nums">
                            {formatPKR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#E5DFD5] px-6 py-5 bg-[#FAF8F4] space-y-3.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C544B]">Subtotal</span>
                  <span className="font-medium text-[#1E1B18] tabular-nums text-base">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#83796E]">
                  Delivery charges and promo codes calculated at checkout.
                </p>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="btn-primary w-full"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </Link>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Link
                      to="/cart"
                      onClick={closeCart}
                      className="text-xs uppercase tracking-[0.1em] text-[#2C2723] hover:text-[#8E6D45] underline underline-offset-4"
                    >
                      View Full Bag
                    </Link>
                    <button
                      type="button"
                      onClick={closeCart}
                      className="text-xs uppercase tracking-[0.1em] text-[#83796E] hover:text-[#1E1B18] cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
