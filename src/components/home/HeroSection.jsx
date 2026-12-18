import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-[#F3EFE8] border-b border-[#E5DFD5] overflow-hidden">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 lg:py-0 lg:min-h-[620px] xl:min-h-[680px]">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6 lg:py-16 order-2 lg:order-1"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#8E6D45]" aria-hidden="true" />
              <span className="overline-label">VELMONT · Pakistan</span>
            </div>

            <h1 className="font-display text-[38px] sm:text-[48px] lg:text-[54px] xl:text-[60px] font-medium leading-[1.06] tracking-[-0.025em] text-[#1E1B18]">
              Refined Essentials.
              <br />
              Timeless Character.
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#5C544B] max-w-md">
              Discover thoughtfully selected men&apos;s accessories designed for everyday distinction, lasting utility, and effortless style.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link to="/shop" className="btn-primary">
                Explore Collection
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </Link>
              <Link to="/gift-sets" className="btn-secondary">
                Discover Gift Sets
              </Link>
            </div>
          </motion.div>

          {/* Editorial Campaign Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 lg:-mr-12 xl:-mr-20"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[620px] xl:h-[680px] overflow-hidden bg-[#E9E3D8]">
              <img
                src="/images/hero-main.jpg"
                alt="Minimalist brushed stainless steel watch with dark brown leather strap, cognac bi-fold wallet, and dark tortoiseshell sunglasses arranged on warm travertine stone"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
