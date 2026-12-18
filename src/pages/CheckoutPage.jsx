import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SITE_CONFIG, PAKISTAN_PROVINCES, PAYMENT_METHODS } from '../data/siteConfig';
import { formatPKR, buildWhatsAppUrl } from '../utils/formatters';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  province: 'Punjab',
  notes: '',
  paymentMethod: 'cod',
};

export default function CheckoutPage() {
  const cart = useStore((s) => s.cart);
  const promoCode = useStore((s) => s.promoCode);
  const clearCart = useStore((s) => s.clearCart);

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    document.title = 'Checkout — VELMONT';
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

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid Pakistani phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please provide your complete street address.';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const previewPayload = {
      customer: { ...form },
      items: cart,
      total: grandTotal,
      paymentLabel: PAYMENT_METHODS.find((m) => m.id === form.paymentMethod)?.label || 'COD',
    };
    setSubmittedOrder(previewPayload);
    clearCart();
  };

  if (submittedOrder) {
    const summaryText = `Hello VELMONT, I would like to confirm my order inquiry:\nName: ${submittedOrder.customer.fullName}\nCity: ${submittedOrder.customer.city}, ${submittedOrder.customer.province}\nPayment: ${submittedOrder.paymentLabel}\nEstimated Total: ${formatPKR(submittedOrder.total)}\nItems: ${submittedOrder.items.map((i) => `${i.name} x${i.quantity}`).join(', ')}`;

    return (
      <div className="bg-[#FAF8F4] min-h-screen py-16 sm:py-24">
        <div className="editorial-container max-w-2xl">
          <div className="bg-[#FFFFFF] border border-[#D1C7B8] p-8 sm:p-12 space-y-6 text-center">
            <div className="w-14 h-14 mx-auto bg-[#F0E8DC] flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-[#8E6D45]" strokeWidth={1.6} />
            </div>
            <div className="space-y-2">
              <p className="overline-label">Frontend Checkout Preview</p>
              <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
                Order Details Validated
              </h1>
              <p className="text-sm text-[#5C544B] leading-relaxed max-w-md mx-auto">
                No payment was charged and no live order was sent to a server yet. This storefront is ready for backend order API integration, or you may send these details straight to our WhatsApp concierge below.
              </p>
            </div>

            <div className="text-left bg-[#F3EFE8] border border-[#E5DFD5] p-5 text-sm space-y-1.5">
              <p><strong className="font-medium">Recipient:</strong> {submittedOrder.customer.fullName}</p>
              <p><strong className="font-medium">Phone:</strong> {submittedOrder.customer.phone}</p>
              <p><strong className="font-medium">Destination:</strong> {submittedOrder.customer.address}, {submittedOrder.customer.city}, {submittedOrder.customer.province}</p>
              <p><strong className="font-medium">Selected Payment:</strong> {submittedOrder.paymentLabel}</p>
              <p><strong className="font-medium">Estimated Total:</strong> {formatPKR(submittedOrder.total)}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href={buildWhatsAppUrl(summaryText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={1.7} />
                Send Inquiry via WhatsApp
              </a>
              <Link to="/shop" className="btn-secondary">
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-10 sm:py-12">
        <div className="editorial-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-[#83796E] mb-2 flex items-center gap-2">
              <Link to="/" className="hover:text-[#1E1B18]">Home</Link>
              <span>/</span>
              <Link to="/cart" className="hover:text-[#1E1B18]">Bag</Link>
              <span>/</span>
              <span className="text-[#1E1B18]">Checkout</span>
            </nav>
            <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
              Checkout
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#5C544B]">
            <Lock className="w-3.5 h-3.5 text-[#8E6D45]" strokeWidth={1.6} />
            <span>Preview Checkout · Ready for Backend API</span>
          </div>
        </div>
      </section>

      <section className="editorial-container py-10 lg:py-14">
        {cart.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-16 space-y-4 border border-[#E5DFD5] bg-[#F3EFE8]/60 px-6">
            <h2 className="font-display text-xl font-medium">No items to check out</h2>
            <p className="text-sm text-[#5C544B]">Add products or a gift set to your bag first.</p>
            <Link to="/shop" className="btn-primary">Shop Collection</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left: Form */}
            <div className="lg:col-span-7 space-y-10">
              {/* Preview Notice */}
              <div className="flex items-start gap-3 p-4 bg-[#F0E8DC] border border-[#D1C7B8] text-xs text-[#2C2723] leading-relaxed">
                <AlertCircle className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.7} />
                <span>
                  This checkout demonstrates the full Pakistan customer flow and form validation. No live payment gateway is connected yet—submitting validates your details and offers a direct WhatsApp inquiry option.
                </span>
              </div>

              {/* Contact & Shipping */}
              <div className="space-y-5">
                <h2 className="font-display text-lg font-medium text-[#1E1B18] border-b border-[#E5DFD5] pb-2.5">
                  Delivery Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                    {errors.fullName && <p className="text-xs text-[#8A3D36] mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+92 300 0000000"
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                    {errors.phone && <p className="text-xs text-[#8A3D36] mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                    {errors.email && <p className="text-xs text-[#8A3D36] mt-1">{errors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Complete Street Address *
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={form.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="House / Office, Street, Sector or Area"
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                    {errors.address && <p className="text-xs text-[#8A3D36] mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      City *
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g. Lahore, Karachi, Islamabad"
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                    {errors.city && <p className="text-xs text-[#8A3D36] mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="province" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Province
                    </label>
                    <select
                      id="province"
                      value={form.province}
                      onChange={(e) => updateField('province', e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    >
                      {PAKISTAN_PROVINCES.map((prov) => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Order / Gift Note (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Include a brief gift message or delivery preference..."
                      className="w-full px-3.5 py-3 bg-[#FFFFFF] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Options */}
              <div className="space-y-4">
                <h2 className="font-display text-lg font-medium text-[#1E1B18] border-b border-[#E5DFD5] pb-2.5">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => {
                    const selected = form.paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-start gap-3.5 p-4 border transition-colors ${
                          !method.active
                            ? 'bg-[#F3EFE8]/60 border-[#E5DFD5] opacity-65 cursor-not-allowed'
                            : selected
                            ? 'bg-[#FFFFFF] border-[#1E1B18] cursor-pointer'
                            : 'bg-[#FAF8F4] border-[#D1C7B8] hover:border-[#8E6D45] cursor-pointer'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={selected}
                          disabled={!method.active}
                          onChange={() => updateField('paymentMethod', method.id)}
                          className="mt-1 accent-[#1E1B18]"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#1E1B18]">
                              {method.label}
                            </span>
                            {!method.active && (
                              <span className="text-[10px] uppercase tracking-[0.1em] text-[#83796E] border border-[#D1C7B8] px-2 py-0.5">
                                Not Connected
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#5C544B] leading-relaxed">
                            {method.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Summary */}
            <aside className="lg:col-span-5">
              <div className="bg-[#F3EFE8] border border-[#E5DFD5] p-6 sm:p-8 space-y-6 sticky top-24">
                <h2 className="font-display text-lg font-medium text-[#1E1B18] border-b border-[#D1C7B8] pb-3">
                  Your Selection ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>

                <ul className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-3.5 items-center">
                      <div className="relative w-14 h-16 bg-[#EAE3D7] shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#1E1B18] text-[#FAF8F4] text-[10px] flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#1E1B18] line-clamp-1">{item.name}</p>
                        {item.variant && <p className="text-[11px] text-[#83796E]">{item.variant}</p>}
                      </div>
                      <span className="text-xs font-medium text-[#1E1B18] tabular-nums">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="space-y-2.5 text-sm border-t border-[#D1C7B8] pt-4">
                  <div className="flex justify-between">
                    <dt className="text-[#5C544B]">Subtotal</dt>
                    <dd className="tabular-nums text-[#1E1B18]">{formatPKR(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#3F5B48]">
                      <dt>Discount ({promoCode})</dt>
                      <dd className="tabular-nums">- {formatPKR(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#5C544B]">Delivery</dt>
                    <dd className="tabular-nums text-[#1E1B18]">
                      {shipping === 0 ? 'Complimentary' : formatPKR(shipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#D1C7B8] font-medium text-base">
                    <dt>Estimated Total</dt>
                    <dd className="font-display text-xl tabular-nums">{formatPKR(grandTotal)}</dd>
                  </div>
                </dl>

                <button type="submit" className="btn-primary w-full">
                  Validate &amp; Review Order Preview
                </button>
              </div>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
}
