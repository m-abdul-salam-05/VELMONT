import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Check, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { GIFT_SETS } from '../data/giftSets';
import { useStore } from '../store/useStore';
import { formatPKR, calculateDiscountPercent, buildWhatsAppUrl } from '../utils/formatters';

export default function GiftSetsPage() {
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    document.title = 'Curated Gift Sets — VELMONT';
  }, []);

  const handleAdd = (setItem) => {
    addToCart(setItem, 1, 'Gift-Ready Presentation Box', true);
    toast.success(`${setItem.name} added to bag.`);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="editorial-container max-w-3xl space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#83796E] flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E1B18]">Home</Link>
            <span>/</span>
            <span className="text-[#1E1B18]">Gift Sets</span>
          </nav>
          <p className="overline-label">The Art of Gifting</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Curated Men&apos;s Gift Sets
          </h1>
          <p className="text-sm sm:text-base text-[#5C544B] leading-relaxed">
            Harmonized pairings arranged inside structured presentation boxes—ready for weddings, anniversaries, Eid, promotions, and executive appreciation across Pakistan.
          </p>
        </div>
      </section>

      <section className="editorial-container py-14 lg:py-20 space-y-10">
        {GIFT_SETS.map((bundle, idx) => {
          const pct = calculateDiscountPercent(bundle.price, bundle.originalPrice);
          const reverse = idx % 2 === 1;
          return (
            <article
              key={bundle.id}
              className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5DFD5] bg-[#FFFFFF]"
            >
              <div
                className={`lg:col-span-6 relative aspect-[16/11] lg:aspect-auto bg-[#F3EFE8] overflow-hidden ${
                  reverse ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={bundle.image}
                  alt={bundle.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {pct > 0 && (
                  <span className="absolute top-4 left-4 bg-[#1E1B18] text-[#FAF8F4] text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 font-medium inline-flex items-center gap-1.5">
                    <Gift className="w-3 h-3" strokeWidth={1.6} />
                    Save {pct}%
                  </span>
                )}
              </div>

              <div
                className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 ${
                  reverse ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <p className="overline-label">Set 0{idx + 1} · {bundle.availability}</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
                    {bundle.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C544B]">
                    {bundle.shortDescription}
                  </p>

                  <div className="border-t border-[#E5DFD5] pt-4 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#83796E]">
                      Box Contents
                    </p>
                    <ul className="space-y-1.5">
                      {bundle.contents.map((line) => (
                        <li key={line} className="flex items-start gap-2 text-sm text-[#2C2723]">
                          <Check className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.8} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-[#83796E]">
                    <strong>Packaging:</strong> {bundle.packaging}
                  </p>
                  <p className="text-xs text-[#83796E]">
                    <strong>Ideal for:</strong> {bundle.idealFor}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-[#E5DFD5]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl font-medium text-[#1E1B18] tabular-nums">
                      {formatPKR(bundle.price)}
                    </span>
                    <span className="text-sm text-[#83796E] line-through tabular-nums">
                      {formatPKR(bundle.originalPrice)}
                    </span>
                    <span className="text-xs font-medium text-[#3F5B48]">
                      Save {formatPKR(bundle.originalPrice - bundle.price)}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => handleAdd(bundle)}
                      className="btn-primary flex-1"
                    >
                      Add Gift Set to Cart
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello VELMONT, I would like to inquire about the "${bundle.name}" gift set (${formatPKR(bundle.price)}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={1.7} />
                      Inquire
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* Corporate Gifting Note */}
        <div className="bg-[#1E1B18] text-[#FAF8F4] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4A67C]">
              Corporate &amp; Bulk Orders
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF8F4]">
              Tailored Gifting for Teams &amp; Clients
            </h2>
            <p className="text-sm text-[#CFC6BB] leading-relaxed">
              Need 10+ boxed sets for corporate events, client milestones, or wedding favors? Connect with our concierge directly for curated options and timelines.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hello VELMONT, I would like to discuss a bulk corporate gift order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 bg-[#FAF8F4] text-[#1E1B18] hover:bg-[#C4A67C] hover:text-[#1E1B18] text-xs uppercase tracking-[0.14em] font-medium transition-colors shrink-0 text-center"
          >
            Discuss Bulk Order
          </a>
        </div>
      </section>
    </div>
  );
}
