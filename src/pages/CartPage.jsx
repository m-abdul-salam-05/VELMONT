import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../store/useStore';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatPKR } from '../utils/formatters';

export default function CartPage() {
  const cart = useStore((s) => s.cart);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const promoCode = useStore((s) => s.promoCode);
  const setPromoCode = useStore((s) => s.setPromoCode);

  const [codeInput, setCodeInput] = useState(promoCode || '');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    document.title = 'Shopping Bag — VELMONT';
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const appliedPromo = promoCode ? SITE_CONFIG.promoCodes[promoCode] : null;
  const discountAmount = appliedPromo ? Math.round((subtotal * appliedPromo.percent) / 100) : 0;
  const discountedSubtotal = subtotal - discountAmount;
  const shipping =
    subtotal === 0
      ? 0
      : discountedSubtotal >= SITE_CONFIG.freeShippingThreshold
      ? 0
      : SITE_CONFIG.standardShippingFee;
  const grandTotal = discountedSubtotal + shipping;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = codeInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a promo code.');
      return;
    }
    if (!SITE_CONFIG.promoCodes[code]) {
      setPromoError('Code not recognized. Try sample code VELMONT10.');
      return;
    }
    setPromoError('');
    setPromoCode(code);
    toast.success(`Applied ${code} (${SITE_CONFIG.promoCodes[code].percent}% reduction).`);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-12 sm:py-16">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="text-xs text-[#83796E] mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E1B18]">Home</Link>
            <span>/</span>
            <span className="text-[#1E1B18]">Shopping Bag</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Shopping Bag
          </h1>
        </div>
      </section>

      <section className="editorial-container py-12 lg:py-16">
        {cart.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 space-y-5 border border-[#E5DFD5] bg-[#F3EFE8]/60 px-6">
            <div className="w-16 h-16 mx-auto border border-[#D1C7B8] bg-[#FAF8F4] flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-[#83796E]" strokeWidth={1.3} />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-medium text-[#1E1B18]">
                Your bag is currently empty
              </h2>
              <p className="text-sm text-[#5C544B]">
                Explore our signature watches, wallets, eyewear, belts, and curated gift sets.
              </p>
            </div>
            <Link to="/shop" className="btn-primary">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Item List */}
            <div className="lg:col-span-8">
              <div className="hidden sm:grid grid-cols-12 pb-3 border-b border-[#E5DFD5] text-[11px] uppercase tracking-[0.12em] text-[#83796E]">
                <span className="col-span-6">Product</span>
                <span className="col-span-3 text-center">Quantity</span>
                <span className="col-span-3 text-right">Total</span>
              </div>

              <ul className="divide-y divide-[#E5DFD5]">
                {cart.map((item) => (
                  <li key={item.key} className="py-6 grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-12 sm:col-span-6 flex gap-4">
                      <Link
                        to={item.isGiftSet ? '/gift-sets' : `/products/${item.slug}`}
                        className="w-20 h-24 sm:w-24 sm:h-28 bg-[#F3EFE8] shrink-0 overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="space-y-1 min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.1em] text-[#83796E]">
                          {item.categoryName}
                        </p>
                        <Link
                          to={item.isGiftSet ? '/gift-sets' : `/products/${item.slug}`}
                          className="font-display text-sm sm:text-base font-medium text-[#1E1B18] hover:text-[#8E6D45] block"
                        >
                          {item.name}
                        </Link>
                        {item.variant && (
                          <p className="text-xs text-[#83796E]">{item.variant}</p>
                        )}
                        <p className="text-xs text-[#5C544B] tabular-nums pt-1">
                          {formatPKR(item.price)} each
                        </p>
                      </div>
                    </div>

                    <div className="col-span-7 sm:col-span-3 flex sm:justify-center items-center gap-3">
                      <div className="inline-flex items-center border border-[#D1C7B8] bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#F3EFE8] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-9 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#F3EFE8] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-[#83796E] hover:text-[#8A3D36] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="col-span-5 sm:col-span-3 text-right">
                      <span className="text-sm sm:text-base font-medium text-[#1E1B18] tabular-nums">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-[#E5DFD5]">
                <Link to="/shop" className="btn-subtle">
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="bg-[#F3EFE8] border border-[#E5DFD5] p-6 sm:p-8 space-y-6 sticky top-24">
                <h2 className="font-display text-lg font-medium text-[#1E1B18] border-b border-[#D1C7B8] pb-3">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <label htmlFor="promo-code" className="text-[11px] uppercase tracking-[0.12em] text-[#5C544B] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#8E6D45]" strokeWidth={1.6} />
                    Discount Code (sample: VELMONT10)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code"
                      type="text"
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value);
                        if (promoError) setPromoError('');
                      }}
                      placeholder="Enter code"
                      className="flex-1 px-3 py-2 bg-[#FAF8F4] border border-[#D1C7B8] text-xs uppercase text-[#1E1B18] focus:outline-none focus:border-[#1E1B18]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 border border-[#1E1B18] text-[11px] uppercase tracking-[0.1em] font-medium hover:bg-[#1E1B18] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && <p className="text-xs text-[#8A3D36]">{promoError}</p>}
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-xs text-[#3F5B48]">
                      <span>{promoCode}: {appliedPromo.label}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPromoCode('');
                          setCodeInput('');
                        }}
                        className="underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                <dl className="space-y-3 text-sm border-t border-[#D1C7B8] pt-4">
                  <div className="flex justify-between">
                    <dt className="text-[#5C544B]">Subtotal</dt>
                    <dd className="font-medium text-[#1E1B18] tabular-nums">{formatPKR(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#3F5B48]">
                      <dt>Discount ({appliedPromo.percent}%)</dt>
                      <dd className="tabular-nums">- {formatPKR(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#5C544B]">Estimated Delivery</dt>
                    <dd className="text-[#1E1B18] tabular-nums">
                      {shipping === 0 ? 'Complimentary' : formatPKR(shipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#D1C7B8] text-base font-medium">
                    <dt className="text-[#1E1B18]">Total</dt>
                    <dd className="font-display text-xl text-[#1E1B18] tabular-nums">
                      {formatPKR(grandTotal)}
                    </dd>
                  </div>
                </dl>

                <Link to="/checkout" className="btn-primary w-full">
                  Proceed to Checkout
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>

                <p className="text-[11px] text-[#83796E] leading-relaxed">
                  Complimentary shipping applies automatically above {formatPKR(SITE_CONFIG.freeShippingThreshold)}.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
