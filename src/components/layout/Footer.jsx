import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, MessageCircle, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { CATEGORIES } from '../../data/categories';
import { buildWhatsAppUrl } from '../../utils/formatters';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1B18] text-[#E5DFD5] pt-16 lg:pt-20 pb-10">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#342F2A]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-display text-2xl font-semibold tracking-[0.26em] text-[#FAF8F4]"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm leading-relaxed text-[#B6ACA0] max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-[#3E3730] flex items-center justify-center text-[#CFC6BB] hover:border-[#8E6D45] hover:text-[#FAF8F4] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 border border-[#3E3730] flex items-center justify-center text-[#CFC6BB] hover:border-[#8E6D45] hover:text-[#FAF8F4] transition-colors"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-[#3E3730] flex items-center justify-center text-[#CFC6BB] hover:border-[#8E6D45] hover:text-[#FAF8F4] transition-colors"
              >
                <Linkedin className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A67C]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6BB]">
              <li>
                <Link to="/shop" className="hover:text-[#FAF8F4] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/best-sellers" className="hover:text-[#FAF8F4] transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#FAF8F4] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/gift-sets" className="hover:text-[#FAF8F4] transition-colors">
                  Gift Sets
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.route} className="hover:text-[#FAF8F4] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A67C]">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6BB]">
              <li>
                <Link to="/contact" className="hover:text-[#FAF8F4] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#FAF8F4] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#FAF8F4] transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#FAF8F4] transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF8F4] transition-colors">
                  Order Tracking
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A67C]">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6BB]">
              <li>
                <Link to="/about" className="hover:text-[#FAF8F4] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/craftsmanship" className="hover:text-[#FAF8F4] transition-colors">
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#FAF8F4] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#FAF8F4] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A67C]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#CFC6BB]">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#FAF8F4] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C4A67C]" strokeWidth={1.5} />
                  <span>{SITE_CONFIG.whatsappNumber}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <Mail className="w-4 h-4 shrink-0 mt-0.5 text-[#C4A67C]" strokeWidth={1.5} />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#FAF8F4] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#C4A67C]" strokeWidth={1.5} />
                <span className="text-[#B6ACA0] text-xs leading-relaxed">
                  {SITE_CONFIG.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9E9488]">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. All rights reserved. Designed for Pakistan.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[#8A8075]">
              Prepared Options:
            </span>
            <span className="px-2.5 py-1 border border-[#3E3730] text-[10px] tracking-[0.08em] uppercase text-[#CFC6BB]">
              Cash on Delivery
            </span>
            <span className="px-2.5 py-1 border border-[#3E3730] text-[10px] tracking-[0.08em] uppercase text-[#CFC6BB]">
              Bank Transfer
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
