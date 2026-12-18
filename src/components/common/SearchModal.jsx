import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { PRODUCTS } from '../../data/products';
import { GIFT_SETS } from '../../data/giftSets';
import { formatPKR } from '../../utils/formatters';

const SUGGESTIONS = [
  'Quartz Watch',
  'Bi-Fold Wallet',
  'Polarized Sunglasses',
  'Reversible Belt',
  'Watch Box',
  'Cufflinks',
  'Gift Set',
];

export default function SearchModal() {
  const isOpen = useStore((s) => s.isSearchOpen);
  const close = useStore((s) => s.closeSearch);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  const allItems = useMemo(() => {
    const productItems = PRODUCTS.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      categoryName: p.categoryName,
      material: p.material,
      price: p.price,
      image: p.image,
      route: `/products/${p.slug}`,
      searchText: `${p.name} ${p.categoryName} ${p.material} ${p.secondaryMaterial || ''} ${p.shortDescription} ${(p.tags || []).join(' ')}`.toLowerCase(),
    }));
    const giftItems = GIFT_SETS.map((g) => ({
      id: g.id,
      slug: g.slug,
      name: g.name,
      categoryName: 'Curated Gift Sets',
      material: 'Gift Box',
      price: g.price,
      image: g.image,
      route: `/gift-sets`,
      searchText: `${g.name} gift set bundle ${g.shortDescription} ${g.contents.join(' ')}`.toLowerCase(),
    }));
    return [...productItems, ...giftItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 6);
    const terms = q.split(/\s+/);
    return allItems.filter((item) => terms.every((t) => item.searchText.includes(t)));
  }, [query, allItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search VELMONT catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative bg-[#FAF8F4] border-b border-[#E5DFD5] shadow-2xl max-h-[88vh] flex flex-col"
          >
            <div className="editorial-container py-5">
              <div className="flex items-center gap-3 border-b border-[#1E1B18] pb-3">
                <Search className="w-5 h-5 text-[#8E6D45] shrink-0" strokeWidth={1.6} />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search watches, wallets, eyewear, belts, or gift sets..."
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#1E1B18] placeholder:text-[#83796E] focus:outline-none"
                  aria-label="Search products"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs uppercase tracking-[0.1em] text-[#83796E] hover:text-[#1E1B18] cursor-pointer px-2"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search"
                  className="p-1.5 text-[#1E1B18] hover:text-[#8E6D45] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Suggestion Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-4">
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#83796E] mr-1">
                  Popular:
                </span>
                {SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 bg-[#F3EFE8] hover:bg-[#E5DFD5] text-[11px] text-[#2C2723] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-y-auto pb-8">
              <div className="editorial-container">
                <div className="flex items-center justify-between mb-4">
                  <p className="overline-label">
                    {query.trim()
                      ? `${results.length} ${results.length === 1 ? 'result' : 'results'} found`
                      : 'Featured Suggestions'}
                  </p>
                  <Link
                    to={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop'}
                    onClick={close}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[#1E1B18] hover:text-[#8E6D45]"
                  >
                    View all
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>

                {results.length === 0 ? (
                  <div className="py-10 text-center space-y-2 border border-[#E5DFD5] bg-[#F3EFE8]/60">
                    <p className="font-display text-lg text-[#1E1B18]">
                      No matching pieces for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-sm text-[#5C544B]">
                      Try searching for watches, wallets, leather, steel, sunglasses, or gift sets.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    {results.slice(0, 6).map((item) => (
                      <Link
                        key={item.id}
                        to={item.route}
                        onClick={close}
                        className="group block"
                      >
                        <div className="aspect-[4/5] bg-[#F3EFE8] overflow-hidden mb-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.1em] text-[#83796E] truncate">
                          {item.categoryName}
                        </p>
                        <p className="text-xs font-medium text-[#1E1B18] group-hover:text-[#8E6D45] line-clamp-1 mt-0.5">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C544B] tabular-nums mt-0.5">
                          {formatPKR(item.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
