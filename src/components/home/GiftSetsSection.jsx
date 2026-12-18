import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Check } from 'lucide-react';
import { toast } from 'sonner';
import { GIFT_SETS } from '../../data/giftSets';
import { useStore } from '../../store/useStore';
import { formatPKR, calculateDiscountPercent } from '../../utils/formatters';

export default function GiftSetsSection() {
  const addToCart = useStore((s) => s.addToCart);
  const featured = GIFT_SETS[0];
  const secondary = GIFT_SETS.slice(1, 5);

  const handleAddSet = (setItem) => {
    addToCart(setItem, 1, 'Gift-Ready Presentation Box', true);
    toast.success(`${setItem.name} added to bag.`);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4]">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div className="space-y-2.5">
            <p className="overline-label">Curated Gifting</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              The Art of Gifting
            </h2>
            <p className="text-sm sm:text-base text-[#5C544B] max-w-lg">
              Thoughtfully paired essentials, ready to make an impression for weddings, milestones, and corporate occasions.
            </p>
          </div>
          <Link to="/gift-sets" className="btn-subtle self-start sm:self-auto">
            Explore All Gift Sets
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Flagship Featured Gift Set */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5DFD5] bg-[#F3EFE8] mb-8 lg:mb-10">
          <div className="lg:col-span-7 relative aspect-[16/11] lg:aspect-auto overflow-hidden bg-[#EAE3D7]">
            <img
              src={featured.image}
              alt={featured.name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-[#1E1B18] text-[#FAF8F4] text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 font-medium inline-flex items-center gap-1.5">
              <Gift className="w-3 h-3" strokeWidth={1.6} />
              Signature Pairing · Save {calculateDiscountPercent(featured.price, featured.originalPrice)}%
            </span>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="overline-label">Most Requested Bundle</p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[#1E1B18]">
                {featured.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#5C544B]">
                {featured.shortDescription}
              </p>

              <div className="pt-2 space-y-2 border-t border-[#E5DFD5]">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#83796E] pt-2">
                  Included inside the box
                </p>
                <ul className="space-y-1.5">
                  {featured.contents.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-sm text-[#2C2723]">
                      <Check className="w-4 h-4 text-[#8E6D45] shrink-0 mt-0.5" strokeWidth={1.8} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[#83796E]">{featured.packaging}</p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl font-medium text-[#1E1B18] tabular-nums">
                  {formatPKR(featured.price)}
                </span>
                <span className="text-sm text-[#83796E] line-through tabular-nums">
                  {formatPKR(featured.originalPrice)}
                </span>
                <span className="text-xs font-medium text-[#3F5B48]">
                  Save {formatPKR(featured.originalPrice - featured.price)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleAddSet(featured)}
                className="btn-primary w-full"
              >
                Add Gift Set to Cart
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Remaining 4 Curated Bundles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {secondary.map((bundle) => {
            const pct = calculateDiscountPercent(bundle.price, bundle.originalPrice);
            return (
              <article
                key={bundle.id}
                className="flex flex-col border border-[#E5DFD5] bg-[#FFFFFF] group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE8]">
                  <img
                    src={bundle.image}
                    alt={bundle.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {pct > 0 && (
                    <span className="absolute top-3 left-3 bg-[#1E1B18] text-[#FAF8F4] text-[10px] uppercase tracking-[0.1em] px-2 py-1 font-medium">
                      Save {pct}%
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-base font-medium text-[#1E1B18] leading-snug">
                      {bundle.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#5C544B]">
                      {bundle.contents.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#E5DFD5]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-[#1E1B18] tabular-nums">
                        {formatPKR(bundle.price)}
                      </span>
                      <span className="text-xs text-[#83796E] line-through tabular-nums">
                        {formatPKR(bundle.originalPrice)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddSet(bundle)}
                      className="w-full py-2.5 border border-[#1E1B18] text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF8F4] text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer"
                    >
                      Add Gift Set to Cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
