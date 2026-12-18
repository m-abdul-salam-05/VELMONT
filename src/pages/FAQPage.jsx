import { useEffect } from 'react';
import FAQAccordion from '../components/common/FAQAccordion';
import { FAQS } from '../data/faqs';
import { buildWhatsAppUrl } from '../utils/formatters';

export default function FAQPage() {
  useEffect(() => {
    document.title = 'FAQs — VELMONT';
  }, []);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="editorial-container max-w-3xl space-y-3">
          <p className="overline-label">Client Care</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#5C544B]">
            Helpful details on ordering, Pakistan nationwide delivery, payment options, gift boxes, and returns.
          </p>
        </div>
      </section>

      <section className="editorial-container py-14 lg:py-20 max-w-4xl">
        <FAQAccordion items={FAQS} />

        <div className="mt-12 p-7 bg-[#F3EFE8] border border-[#E5DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-medium text-[#1E1B18]">
              Still have a question?
            </h2>
            <p className="text-sm text-[#5C544B]">
              Speak directly with our support team on WhatsApp.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            Message on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
