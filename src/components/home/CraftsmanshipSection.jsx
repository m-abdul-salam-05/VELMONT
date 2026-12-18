import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    num: '01',
    title: 'Material Selection',
    body: 'Thoughtful focus on balanced tones, tactile surfaces, and dependable everyday construction.',
  },
  {
    num: '02',
    title: 'Practical Functionality',
    body: 'Slim pocket geometry, readable dials, and versatile two-tone staples shaped for daily wear.',
  },
  {
    num: '03',
    title: 'Refined Finishing',
    body: 'Clean edge paint, restrained hardware, and understated proportions free of loud branding.',
  },
  {
    num: '04',
    title: 'Thoughtful Presentation',
    body: 'Each order is prepared cleanly inside protective packaging suited for personal use or gifting.',
  },
];

export default function CraftsmanshipSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#1E1B18] text-[#FAF8F4]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4A67C] font-medium">
              Our Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#FAF8F4] leading-[1.15]">
              Quality Is in the Details.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#CFC6BB]">
              Every accessory in our curation is evaluated for practical balance, clean finishing, and lasting visual calm—never superficial ornament.
            </p>
            <Link
              to="/craftsmanship"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#FAF8F4] border-b border-[#C4A67C] pb-1.5 hover:text-[#C4A67C] transition-colors"
            >
              Explore Our Craftsmanship
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {PILLARS.map((item) => (
              <div
                key={item.num}
                className="border-t border-[#3E3730] pt-5 space-y-2.5"
              >
                <span className="text-xs font-medium tracking-[0.14em] text-[#C4A67C]">
                  {item.num}
                </span>
                <h3 className="font-display text-lg font-medium text-[#FAF8F4]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B6ACA0]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
