import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function EditorialStorySection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] bg-[#F3EFE8] overflow-hidden">
              <img
                src="/images/editorial-story.jpg"
                alt="Open dark walnut watch box beside a classic steel watch, espresso leather cardholder, and charcoal blazer cuff on natural linen"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#8E6D45]" aria-hidden="true" />
              <span className="overline-label">Brand Philosophy</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-[#1E1B18]">
              Designed for the Details That Matter.
            </h2>

            <p className="text-[15px] leading-relaxed text-[#5C544B]">
              From everyday essentials to considered gifts, discover accessories that bring together practical design, timeless appeal, and thoughtful presentation. Every pairing in the VELMONT catalogue is selected to complement a composed masculine wardrobe without chasing passing noise.
            </p>

            <div className="pt-2">
              <Link to="/about" className="btn-secondary">
                Discover Our Story
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
