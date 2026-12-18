import { SAMPLE_TESTIMONIALS } from '../../data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F3EFE8] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="max-w-2xl mb-12 space-y-2.5">
          <p className="overline-label">Client Impressions</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Words From Our Customers
          </h2>
          <p className="text-xs uppercase tracking-[0.08em] text-[#83796E] pt-1">
            Sample preview quotes — replace with verified customer reviews upon launch
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-[#FAF8F4] border border-[#E5DFD5] p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <p className="text-[15px] leading-relaxed text-[#2C2723]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="border-t border-[#E5DFD5] pt-4 space-y-0.5">
                <p className="font-display text-sm font-medium text-[#1E1B18]">
                  {item.author}
                </p>
                <p className="text-xs text-[#83796E]">{item.product}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
