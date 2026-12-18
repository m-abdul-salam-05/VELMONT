import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight, Heart, MessageCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { SITE_CONFIG } from '../../data/siteConfig';
import { buildWhatsAppUrl } from '../../utils/formatters';

const PRIMARY_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Curated Gift Sets', to: '/gift-sets' },
];

const CATEGORY_ITEMS = [
  { label: 'Watches & Organizers', to: '/collections/watches-organizers' },
  { label: 'Wallets & Cardholders', to: '/collections/wallets-cardholders' },
  { label: 'Sunglasses & Eyewear', to: '/collections/sunglasses-eyewear' },
  { label: 'Belts & Formal Accents', to: '/collections/belts-formal-accents' },
];

const INFO_ITEMS = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Craftsmanship', to: '/craftsmanship' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Shipping & Returns', to: '/shipping-returns' },
];

export default function MobileMenu() {
  const isOpen = useStore((s) => s.isMobileMenuOpen);
  const close = useStore((s) => s.closeMobileMenu);
  const openWishlist = useStore((s) => s.openWishlist);
  const wishlistCount = useStore((s) => s.wishlist.length);
  const location = useLocation();

  useEffect(() => {
    close();
  }, [location.pathname, close]);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-[86%] max-w-[360px] bg-[#FAF8F4] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5DFD5]">
              <span className="font-display text-lg font-semibold tracking-[0.24em] text-[#1E1B18]">
                {SITE_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              <div className="space-y-3">
                <p className="overline-label">Storefront</p>
                <ul className="space-y-2.5">
                  {PRIMARY_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="flex items-center justify-between py-1 text-base font-display text-[#1E1B18] hover:text-[#8E6D45] transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-[#83796E]" strokeWidth={1.5} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
                <p className="overline-label">Collections</p>
                <ul className="space-y-2.5">
                  {CATEGORY_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block py-1 text-sm text-[#2C2723] hover:text-[#8E6D45] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
                <p className="overline-label">House of {SITE_CONFIG.brandName}</p>
                <ul className="space-y-2.5">
                  {INFO_ITEMS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block py-1 text-sm text-[#5C544B] hover:text-[#1E1B18] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[#E5DFD5] p-6 space-y-3 bg-[#F3EFE8]">
              <button
                type="button"
                onClick={() => {
                  close();
                  openWishlist();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 border border-[#1E1B18] text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]"
              >
                <Heart className="w-4 h-4" strokeWidth={1.5} />
                Wishlist ({wishlistCount})
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1E1B18] text-[#FAF8F4] text-xs uppercase tracking-[0.12em] font-medium"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                WhatsApp Concierge
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
