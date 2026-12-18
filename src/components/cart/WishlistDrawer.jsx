import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../store/useStore';
import { formatPKR } from '../../utils/formatters';

export default function WishlistDrawer() {
  const isOpen = useStore((s) => s.isWishlistOpen);
  const close = useStore((s) => s.closeWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  const moveToCart = (item) => {
    addToCart(item, 1, null, true);
    toggleWishlist(item);
    close();
    toast.success(`${item.name} moved to shopping bag.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Saved wishlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-full max-w-[400px] bg-[#FAF8F4] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5DFD5]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.6} />
                <h2 className="font-display text-sm font-medium uppercase tracking-[0.14em] text-[#1E1B18]">
                  Saved Items ({wishlist.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close wishlist"
                className="p-2 -mr-2 text-[#1E1B18] hover:text-[#8E6D45] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-14 h-14 border border-[#E5DFD5] bg-[#F3EFE8] flex items-center justify-center">
                    <Heart className="w-6 h-6 text-[#83796E]" strokeWidth={1.4} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-lg font-medium text-[#1E1B18]">
                      No saved items yet
                    </p>
                    <p className="text-sm text-[#5C544B] max-w-xs">
                      Tap the heart icon on any piece to curate your personal shortlist.
                    </p>
                  </div>
                  <Link to="/shop" onClick={close} className="btn-secondary mt-2">
                    Browse Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5DFD5]">
                  {wishlist.map((item) => (
                    <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                      <Link
                        to={item.isGiftSet ? '/gift-sets' : `/products/${item.slug}`}
                        onClick={close}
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
                              onClick={close}
                              className="text-sm font-medium text-[#1E1B18] hover:text-[#8E6D45] line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(item)}
                              aria-label={`Remove ${item.name} from wishlist`}
                              className="p-1 text-[#83796E] hover:text-[#8A3D36] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-xs font-medium text-[#5C544B] mt-1 tabular-nums">
                            {formatPKR(item.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => moveToCart(item)}
                          className="mt-2 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#1E1B18] hover:bg-[#8E6D45] text-[#FAF8F4] text-[10px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3 h-3" strokeWidth={1.6} />
                          Move to Bag
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
