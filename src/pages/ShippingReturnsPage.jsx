import { useEffect } from 'react';
import { Truck, RotateCcw, PackageCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatPKR } from '../utils/formatters';

export default function ShippingReturnsPage() {
  useEffect(() => {
    document.title = 'Shipping & Returns — VELMONT';
  }, []);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="editorial-container max-w-3xl space-y-3">
          <p className="overline-label">Client Care</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Shipping &amp; Returns
          </h1>
          <p className="text-sm sm:text-base text-[#5C544B]">
            Delivery estimates, packaging standards, and return guidance across Pakistan. (Editable sample policy.)
          </p>
        </div>
      </section>

      <section className="editorial-container py-14 lg:py-20 max-w-4xl space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Truck,
              title: 'Major Cities',
              desc: 'Typically 2–4 working days across Lahore, Karachi, Islamabad, Rawalpindi, and Faisalabad.',
            },
            {
              icon: PackageCheck,
              title: 'Delivery Charges',
              desc: `Complimentary over ${formatPKR(SITE_CONFIG.freeShippingThreshold)}. Standard rate ${formatPKR(SITE_CONFIG.standardShippingFee)} below threshold.`,
            },
            {
              icon: RotateCcw,
              title: '7-Day Returns',
              desc: 'Unused items in original packaging may be requested for return or exchange within 7 days.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[#F3EFE8] border border-[#E5DFD5] p-6 space-y-3">
              <Icon className="w-5 h-5 text-[#8E6D45]" strokeWidth={1.5} />
              <h2 className="font-display text-base font-medium text-[#1E1B18]">{title}</h2>
              <p className="text-xs leading-relaxed text-[#5C544B]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6 text-[15px] leading-relaxed text-[#5C544B]">
          <div>
            <h2 className="font-display text-xl font-medium text-[#1E1B18] mb-2">
              Order Confirmation &amp; Dispatch
            </h2>
            <p>
              Orders placed via the storefront are confirmed before courier dispatch. High-value or multi-box corporate gift orders may receive a brief WhatsApp confirmation call to ensure accurate delivery timing.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-medium text-[#1E1B18] mb-2">
              Return &amp; Exchange Eligibility
            </h2>
            <p>
              To remain eligible for exchange or return, items must be unworn, unused, free of scuffs or adjustments, and returned inside their original VELMONT presentation box with any included cards or pouches.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-medium text-[#1E1B18] mb-2">
              Damaged Parcels
            </h2>
            <p>
              If an item arrives damaged in transit, please contact our concierge on WhatsApp ({SITE_CONFIG.whatsappNumber}) within 24 hours of receipt with photos of the box and product so we can review promptly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
