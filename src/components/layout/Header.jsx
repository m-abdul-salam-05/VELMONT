import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, ChevronDown, ArrowRight, User } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { CATEGORIES } from '../../data/categories';
import { SITE_CONFIG } from '../../data/siteConfig';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop', hasMega: true },
  { label: 'Watches', to: '/collections/watches-organizers' },
  { label: 'Wallets', to: '/collections/wallets-cardholders' },
  { label: 'Eyewear', to: '/collections/sunglasses-eyewear' },
  { label: 'Belts', to: '/collections/belts-formal-accents' },
  { label: 'Gift Sets', to: '/gift-sets' },
  { label: 'About Us', to: '/about' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimerRef = useRef(null);
  const location = useLocation();

  const cartCount = useStore((s) => s.cart.reduce((sum, i) => sum + i.quantity, 0));
  const wishlistCount = useStore((s) => s.wishlist.length);
  const openCart = useStore((s) => s.openCart);
  const openWishlist = useStore((s) => s.openWishlist);
  const openSearch = useStore((s) => s.openSearch);
  const openMobileMenu = useStore((s) => s.openMobileMenu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname]);

  const handleMegaEnter = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimerRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DFD5] shadow-[0_1px_12px_rgba(30,27,24,0.04)]'
          : 'bg-[#FAF8F4] border-b border-[#E5DFD5]'
      }`}
    >
      <div className="editorial-container flex items-center justify-between h-16 lg:h-[74px] gap-4">
        {/* Mobile Menu Button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="p-2 -ml-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 group focus:outline-none"
          aria-label={`${SITE_CONFIG.brandName} Home`}
        >
          <span className="font-display text-xl sm:text-[22px] font-semibold tracking-[0.26em] text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Center Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((link) => {
            if (link.hasMega) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={handleMegaEnter}
                  onMouseLeave={handleMegaLeave}
                >
                  <NavLink
                    to={link.to}
                    onFocus={handleMegaEnter}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 py-2 text-[12px] tracking-[0.11em] uppercase transition-colors ${
                        isActive
                          ? 'text-[#8E6D45] font-medium'
                          : 'text-[#2C2723] hover:text-[#8E6D45]'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        megaOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </NavLink>
                </div>
              );
            }

            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-2 text-[12px] tracking-[0.11em] uppercase transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#8E6D45] font-medium'
                      : 'text-[#2C2723] hover:text-[#8E6D45]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="p-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </button>

          <Link
            to="/contact"
            aria-label="Client Concierge"
            className="hidden sm:inline-flex p-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors"
            title="Client Concierge & Inquiries"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </Link>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved items)`}
            className="relative hidden sm:inline-flex p-2 text-[#1E1B18] hover:text-[#8E6D45] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#8E6D45] text-[#FAF8F4] text-[9px] font-medium flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative p-2 -mr-2 sm:mr-0 text-[#1E1B18] hover:text-[#8E6D45] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#1E1B18] text-[#FAF8F4] text-[9px] font-medium flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu for Shop */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF8F4] border-b border-[#E5DFD5] shadow-[0_18px_40px_rgba(30,27,24,0.08)]"
          >
            <div className="editorial-container py-9 grid grid-cols-12 gap-8">
              <div className="col-span-3 space-y-5 border-r border-[#E5DFD5] pr-6">
                <p className="overline-label">Curated Collections</p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link
                      to="/shop"
                      className="text-[#1E1B18] font-medium hover:text-[#8E6D45] transition-colors flex items-center justify-between"
                    >
                      <span>Shop All Essentials</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/best-sellers"
                      className="text-[#5C544B] hover:text-[#8E6D45] transition-colors block"
                    >
                      Best Sellers
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/new-arrivals"
                      className="text-[#5C544B] hover:text-[#8E6D45] transition-colors block"
                    >
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/gift-sets"
                      className="text-[#5C544B] hover:text-[#8E6D45] transition-colors block"
                    >
                      Curated Gift Sets
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/craftsmanship"
                      className="text-[#5C544B] hover:text-[#8E6D45] transition-colors block"
                    >
                      Our Craftsmanship
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-9 grid grid-cols-4 gap-5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={cat.route}
                    className="group block"
                  >
                    <div className="aspect-[4/5] bg-[#F3EFE8] overflow-hidden mb-3">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
                      {cat.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
