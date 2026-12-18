import { ShieldCheck, Lock, Truck, MessageCircle } from 'lucide-react';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Premium Selected Products',
    subtitle: 'Curated for quiet proportion & utility',
  },
  {
    icon: Lock,
    title: 'Secure Payment Options',
    subtitle: 'COD & direct transfer prepared',
  },
  {
    icon: Truck,
    title: 'Reliable Nationwide Delivery',
    subtitle: 'Across Lahore, Karachi, Islamabad & beyond',
  },
  {
    icon: MessageCircle,
    title: 'Easy Customer Support',
    subtitle: 'Direct WhatsApp concierge assistance',
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-[#FAF8F4] border-b border-[#E5DFD5]" aria-label="Brand assurances">
      <div className="editorial-container py-7 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {BENEFITS.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="w-9 h-9 border border-[#E5DFD5] bg-[#F3EFE8] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.5} />
              </div>
              <div className="space-y-0.5">
                <h2 className="font-display text-[13px] font-medium text-[#1E1B18] tracking-[0.01em]">
                  {title}
                </h2>
                <p className="text-xs text-[#83796E] leading-relaxed">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
