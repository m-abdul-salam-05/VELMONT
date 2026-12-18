import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Newsletter from '../components/home/Newsletter';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — VELMONT';
  }, []);

  return (
    <div className="bg-[#FAF8F4]">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-16 sm:py-24">
        <div className="editorial-container max-w-4xl space-y-5">
          <p className="overline-label">About VELMONT</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1E1B18]">
            More Than Accessories. A Standard of Everyday Style.
          </h1>
          <p className="text-base sm:text-lg text-[#5C544B] leading-relaxed max-w-2xl">
            VELMONT is a modern men&apos;s accessories destination serving Pakistan with thoughtfully selected essentials and presentation-ready gift sets built for quiet confidence.
          </p>
        </div>
      </section>

      <section className="editorial-container py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[4/5] bg-[#F3EFE8] overflow-hidden">
            <img
              src="/images/about-editorial.jpg"
              alt="Tailored gentleman wearing minimalist dark eyewear and formal suiting"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1B18]">
              Understated Utility, Selected With Intention
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5C544B]">
              We created this storefront for men who appreciate restraint—clean dials instead of busy ornaments, slim wallets instead of bulky pockets, and disciplined formal accents that elevate tailoring without demanding attention.
            </p>
            <p className="text-[15px] leading-relaxed text-[#5C544B]">
              Whether you are refining your own daily carry or selecting a considered gift for a husband, father, brother, or colleague, every VELMONT pairing aims to balance practical longevity with calm visual presentation.
            </p>
            <div className="bg-[#F3EFE8] border border-[#E5DFD5] p-5 text-xs text-[#83796E] leading-relaxed">
              Placeholder notice: Company history, founding milestones, and leadership details are intentionally omitted pending official brand copy from the client.
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/shop" className="btn-primary">
                Explore Collection
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </Link>
              <Link to="/craftsmanship" className="btn-secondary">
                Our Craftsmanship
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F3EFE8] border-y border-[#E5DFD5]">
        <div className="editorial-container grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {[
            {
              title: 'Who We Serve',
              text: 'Business executives, entrepreneurs, corporate professionals, and gift buyers across Pakistan seeking dependable masculine elegance.',
            },
            {
              title: 'How We Select',
              text: 'Each piece is screened for visual harmony, neutral color pairing, practical everyday ergonomics, and suitability for gifting.',
            },
            {
              title: 'Our Commitment',
              text: 'Clear pricing in PKR, honest product descriptions, responsive WhatsApp concierge support, and reliable nationwide dispatch.',
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2.5 border-t border-[#D1C7B8] pt-5">
              <h3 className="font-display text-lg font-medium text-[#1E1B18]">{col.title}</h3>
              <p className="text-sm leading-relaxed text-[#5C544B]">{col.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
