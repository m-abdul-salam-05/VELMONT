import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const STAGES = [
  {
    num: '01',
    title: 'Thoughtful Material Selection',
    description:
      'Every collection begins with disciplined surface pairings—rich warm browns, deep espressos, brushed steel tones, matte blacks, and walnut wood finishes—so items combine effortlessly across your wardrobe.',
    image: '/images/prod-belt-ratchet.jpg',
  },
  {
    num: '02',
    title: 'Practical Everyday Functionality',
    description:
      'Slim cardholders keep tailored trouser lines clean, dual-sided belts simplify travel packing, and balanced dials read clearly under both office and daylight lighting.',
    image: '/images/prod-wallet-executive.jpg',
  },
  {
    num: '03',
    title: 'Refined Finishing & Hardware',
    description:
      'We favor clean tonal stitching, chamfered metal clasps, brushed satin faces, and quiet silhouette lines free from distracting external branding.',
    image: '/images/prod-watch-steel.jpg',
  },
  {
    num: '04',
    title: 'Packaging & Gift Presentation',
    description:
      'Every watch, wallet, formal accent, and curated gift box is inspected prior to dispatch and cushioned inside structured protective packaging suitable for direct gifting.',
    image: '/images/editorial-story.jpg',
  },
];

export default function CraftsmanshipPage() {
  useEffect(() => {
    document.title = 'Our Craftsmanship — VELMONT';
  }, []);

  return (
    <div className="bg-[#FAF8F4]">
      <section className="bg-[#1E1B18] text-[#FAF8F4] py-16 sm:py-24">
        <div className="editorial-container max-w-4xl space-y-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#C4A67C] font-medium">
            Our Craftsmanship &amp; Standards
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-[#FAF8F4]">
            Quality Is in the Details.
          </h1>
          <p className="text-base text-[#CFC6BB] leading-relaxed max-w-2xl">
            A transparent look at the design principles guiding our accessory curation, inspection routines, and gift-ready presentation.
          </p>
        </div>
      </section>

      <section className="editorial-container py-16 lg:py-24 space-y-16 lg:space-y-24">
        {STAGES.map((stage, idx) => (
          <div
            key={stage.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          >
            <div
              className={`lg:col-span-6 aspect-[4/3] bg-[#F3EFE8] overflow-hidden ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <img
                src={stage.image}
                alt={stage.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="overline-label">Standard {stage.num}</span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
                {stage.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5C544B] max-w-lg">
                {stage.description}
              </p>
            </div>
          </div>
        ))}

        <div className="bg-[#F3EFE8] border border-[#E5DFD5] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-xs text-[#83796E] max-w-xl leading-relaxed">
            Transparency note: VELMONT does not publish unverified manufacturing claims, origin labels, or third-party certifications. Final verified material grades will be listed individually on each live product SKU.
          </p>
          <Link to="/shop" className="btn-primary shrink-0">
            Shop Collection
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}
