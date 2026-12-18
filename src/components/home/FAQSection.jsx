import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FAQAccordion from '../common/FAQAccordion';
import { FAQS } from '../../data/faqs';

export default function FAQSection() {
  const homeFaqs = FAQS.slice(0, 7);

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <p className="overline-label">Client Care</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm leading-relaxed text-[#5C544B]">
              Clear answers on ordering, nationwide delivery across Pakistan, Cash on Delivery, gift boxes, and returns.
            </p>
            <div className="pt-2">
              <Link to="/faqs" className="btn-subtle">
                View All FAQs
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion items={homeFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
