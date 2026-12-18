import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RotateCcw,
  Gift,
  MessageCircle,
  ZoomIn,
  X,
  Check,
  ChevronDown,
} from 'lucide-react';
import { toast } from 'sonner';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { useStore } from '../store/useStore';
import {
  formatPKR,
  calculateDiscountPercent,
  buildWhatsAppUrl,
} from '../utils/formatters';
import ProductGrid from '../components/products/ProductGrid';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);

  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isSaved = useStore((s) =>
    product ? s.wishlist.some((item) => item.id === product.id) : false
  );
  const recentlyViewed = useStore((s) => s.recentlyViewed);
  const addRecentlyViewed = useStore((s) => s.addRecentlyViewed);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openSection, setOpenSection] = useState('specs');

  useEffect(() => {
    if (!product) return;
    document.title = `${product.name} — VELMONT`;
    setActiveImage(0);
    setSelectedVariant(product.variants?.[0] || '');
    setQuantity(1);
    addRecentlyViewed(product.slug);
    window.scrollTo(0, 0);
  }, [product, addRecentlyViewed]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const byId = (product.relatedIds || [])
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
    if (byId.length >= 4) return byId.slice(0, 4);
    const sameCat = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id && !byId.some((r) => r.id === p.id)
    );
    return [...byId, ...sameCat].slice(0, 4);
  }, [product]);

  const bundleCompanion = relatedProducts[0] || null;

  const recentProducts = useMemo(() => {
    if (!product) return [];
    return recentlyViewed
      .filter((s) => s !== product.slug)
      .map((s) => getProductBySlug(s))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentlyViewed, product]);

  if (!product) {
    return (
      <div className="editorial-container py-24 text-center space-y-5">
        <p className="overline-label">Not Found</p>
        <h1 className="font-display text-3xl font-medium">Piece Not Found</h1>
        <p className="text-sm text-[#5C544B]">
          This product may have been moved or removed from our current selection.
        </p>
        <Link to="/shop" className="btn-primary">
          Return to Shop
        </Link>
      </div>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    addToCart(product, quantity, selectedVariant || null, true);
    toast.success(`${product.name} added to bag.`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant || null, false);
    navigate('/checkout');
  };

  const handleAddBundle = () => {
    if (!bundleCompanion) return;
    addToCart(product, 1, selectedVariant || null, false);
    addToCart(bundleCompanion, 1, bundleCompanion.variants?.[0] || null, true);
    toast.success('Both pieces added to your bag as a pairing.');
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    toast[added ? 'success' : 'info'](
      added ? 'Saved to your wishlist.' : 'Removed from your wishlist.'
    );
  };

  const whatsappInquiry = buildWhatsAppUrl(
    `Hello VELMONT, I would like to inquire about "${product.name}" (SKU: ${product.sku}, ${formatPKR(product.price)}).`
  );

  return (
    <div className="bg-[#FAF8F4]">
      {/* Breadcrumb */}
      <div className="editorial-container pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="text-xs text-[#83796E] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#1E1B18]">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.category}`} className="hover:text-[#1E1B18]">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#1E1B18]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Split */}
      <section className="editorial-container pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] bg-[#F3EFE8] overflow-hidden group">
              <img
                src={gallery[activeImage]}
                alt={`${product.name} — view ${activeImage + 1}`}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-[#1E1B18] text-[#FAF8F4] text-[10px] tracking-[0.12em] uppercase px-2.5 py-1.5 font-medium">
                  Save {discount}%
                </span>
              )}
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 p-2.5 bg-[#FAF8F4]/90 hover:bg-[#FAF8F4] border border-[#E5DFD5] text-[#1E1B18] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Select image ${idx + 1}`}
                    className={`aspect-[4/5] bg-[#F3EFE8] overflow-hidden border transition-colors cursor-pointer ${
                      idx === activeImage ? 'border-[#1E1B18]' : 'border-transparent hover:border-[#D1C7B8]'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-6">
            <div className="space-y-2.5 border-b border-[#E5DFD5] pb-6">
              <div className="flex items-center justify-between gap-3">
                <Link
                  to={`/collections/${product.category}`}
                  className="overline-label hover:underline underline-offset-4"
                >
                  {product.categoryName}
                </Link>
                <span className="text-[11px] uppercase tracking-[0.1em] text-[#83796E]">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.02em] text-[#1E1B18] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-display text-2xl font-medium text-[#1E1B18] tabular-nums">
                  {formatPKR(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-[#83796E] line-through tabular-nums">
                      {formatPKR(product.originalPrice)}
                    </span>
                    <span className="text-xs font-medium text-[#3F5B48]">
                      Save {formatPKR(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.availability === 'Limited Stock' ? 'bg-[#8E6D45]' : 'bg-[#3F5B48]'
                  }`}
                />
                <span className="text-xs text-[#2C2723] font-medium">
                  {product.availability}
                </span>
                <span className="text-xs text-[#83796E]">· Nationwide delivery in Pakistan</span>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-[#5C544B]">
              {product.description}
            </p>

            {/* Variant Selector */}
            {product.variants?.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]">
                  {product.isBelt ? 'Belt Size' : 'Option'}:{' '}
                  <span className="font-normal text-[#5C544B] normal-case tracking-normal">
                    {selectedVariant}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        selectedVariant === variant
                          ? 'bg-[#1E1B18] border-[#1E1B18] text-[#FAF8F4]'
                          : 'bg-[#FAF8F4] border-[#D1C7B8] text-[#2C2723] hover:border-[#1E1B18]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
                {product.isBelt && (
                  <p className="text-[11px] text-[#83796E]">
                    Fit guidance: Typically order 2 inches above your trouser waist size. Confirm exact strap measurements with our team on WhatsApp if unsure.
                  </p>
                )}
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[#D1C7B8] bg-[#FAF8F4]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center hover:bg-[#F3EFE8] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center hover:bg-[#F3EFE8] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="btn-primary flex-1"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                  Add to Bag
                </button>

                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="w-12 h-12 border border-[#D1C7B8] hover:border-[#1E1B18] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isSaved ? 'fill-[#8E6D45] text-[#8E6D45]' : 'text-[#1E1B18]'
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn-secondary w-full"
              >
                Buy Now
              </button>

              <a
                href={whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.12em] font-medium text-[#2C2723] hover:text-[#8E6D45] border border-[#E5DFD5] bg-[#F3EFE8] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={1.7} />
                Ask About This Piece on WhatsApp
              </a>
            </div>

            {/* Key Conversion Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E5DFD5] text-xs text-[#5C544B]">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>2–4 day major city delivery</span>
              </div>
              <div className="flex items-start gap-2">
                <Gift className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Gift-ready presentation box</span>
              </div>
              <div className="flex items-start gap-2">
                <RotateCcw className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>7-day sample return window</span>
              </div>
            </div>

            {/* Make It a Gift Set Upsell */}
            {bundleCompanion && (
              <div className="bg-[#F3EFE8] border border-[#E5DFD5] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="overline-label">Make It a Gift Set</p>
                  <span className="text-[11px] text-[#5C544B]">Recommended Pairing</span>
                </div>
                <div className="flex items-center gap-4">
                  <Link
                    to={`/products/${bundleCompanion.slug}`}
                    className="w-16 h-20 bg-[#EAE3D7] shrink-0 overflow-hidden"
                  >
                    <img
                      src={bundleCompanion.image}
                      alt={bundleCompanion.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#83796E] uppercase tracking-[0.08em]">
                      Complete Your Look
                    </p>
                    <Link
                      to={`/products/${bundleCompanion.slug}`}
                      className="text-sm font-medium text-[#1E1B18] hover:text-[#8E6D45] line-clamp-1"
                    >
                      {bundleCompanion.name}
                    </Link>
                    <p className="text-xs text-[#5C544B] tabular-nums mt-0.5">
                      Combined: {formatPKR(product.price + bundleCompanion.price)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddBundle}
                  className="w-full py-2.5 border border-[#1E1B18] text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF8F4] text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer"
                >
                  Add Both Pieces to Bag
                </button>
              </div>
            )}

            {/* Accordion Specifications */}
            <div className="divide-y divide-[#E5DFD5] border-y border-[#E5DFD5]">
              {[
                {
                  id: 'specs',
                  title: 'Specifications & Material',
                  content: (
                    <div className="space-y-2.5 text-sm">
                      <dl className="divide-y divide-[#EAE3D7]">
                        <div className="py-2 flex justify-between gap-4">
                          <dt className="text-[#83796E]">Primary Material Theme</dt>
                          <dd className="text-[#1E1B18] font-medium text-right">{product.material}</dd>
                        </div>
                        {(product.specifications || []).map((spec) => (
                          <div key={spec.label} className="py-2 flex justify-between gap-4">
                            <dt className="text-[#83796E]">{spec.label}</dt>
                            <dd className="text-[#2C2723] text-right">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="text-[11px] text-[#83796E] pt-1">
                        Temporary catalogue specification — confirm final vendor certifications before launch.
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'care',
                  title: 'Care & Gifting Notes',
                  content: (
                    <div className="space-y-2 text-sm text-[#5C544B] leading-relaxed">
                      <p>{product.careInstructions}</p>
                      <p className="flex items-start gap-2 pt-1 text-[#2C2723]">
                        <Check className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.8} />
                        <span>{product.giftSuitability}</span>
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'shipping',
                  title: 'Delivery & Returns',
                  content: (
                    <div className="space-y-2 text-sm text-[#5C544B] leading-relaxed">
                      <p>
                        Complimentary nationwide delivery on orders above PKR 12,000 (standard fee PKR 350 below threshold). Typical dispatch arrives in 2–4 working days in major cities.
                      </p>
                      <p>
                        Unused items in original packaging may be requested for return or exchange within 7 days of delivery.
                      </p>
                    </div>
                  ),
                },
              ].map((sec) => {
                const open = openSection === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      type="button"
                      onClick={() => setOpenSection(open ? '' : sec.id)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-xs uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
                        {sec.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5C544B] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && <div className="pb-5">{sec.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#F3EFE8] border-t border-[#E5DFD5]">
          <div className="editorial-container">
            <div className="mb-10 space-y-2">
              <p className="overline-label">You May Also Like</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
                Complete Your Look
              </h2>
            </div>
            <ProductGrid products={relatedProducts} columns={4} />
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="py-16 bg-[#FAF8F4] border-t border-[#E5DFD5]">
          <div className="editorial-container">
            <div className="mb-10 space-y-2">
              <p className="overline-label">Your History</p>
              <h2 className="font-display text-2xl font-medium text-[#1E1B18]">
                Recently Viewed
              </h2>
            </div>
            <ProductGrid products={recentProducts} columns={4} />
          </div>
        </section>
      )}

      {/* Image Lightbox */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-[#1E1B18]/90 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed product view"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom view"
              className="absolute top-5 right-5 p-2 text-[#FAF8F4] hover:text-[#C4A67C] cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.6} />
            </button>
            <img
              src={gallery[activeImage]}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
