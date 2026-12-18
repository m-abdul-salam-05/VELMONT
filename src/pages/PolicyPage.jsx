import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Draft policy template — have legal counsel review and tailor before live launch.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you interact with this storefront, details you enter (such as name, phone number, email address, and delivery address) are used strictly to process order inquiries and provide customer support. In this frontend preview, cart and wishlist data remain stored locally in your browser.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Customer contact information is used solely to coordinate order confirmation, courier delivery, customer care responses, and optional newsletter communications when you explicitly subscribe.',
      },
      {
        heading: 'Third-Party Services',
        body: 'When payment gateways, courier APIs, or analytics tools are connected in production, only necessary operational data should be shared under appropriate security safeguards.',
      },
      {
        heading: 'Contact Regarding Privacy',
        body: `For questions about your personal information, email ${SITE_CONFIG.email} or message our team via WhatsApp at ${SITE_CONFIG.whatsappNumber}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Draft policy template — confirm final legal terms before accepting live commercial orders.',
    sections: [
      {
        heading: 'Storefront Information & Pricing',
        body: 'All product prices are displayed in Pakistani Rupees (PKR). Catalogue items, availability labels, and specifications in this preview build are editable sample placeholders and subject to confirmation before launch.',
      },
      {
        heading: 'Orders & Availability',
        body: 'Submission of a checkout inquiry does not constitute a completed payment or binding sale until verified by the business. Payment gateways such as JazzCash and Easypaisa remain inactive until connected.',
      },
      {
        heading: 'Product Photography & Finishes',
        body: 'Natural wood grain, leather finishes, and subtle metallic tones may appear slightly different across screens and lighting conditions.',
      },
      {
        heading: 'Governing Terms',
        body: 'These terms will be updated to reflect the registered business entity and applicable laws of Pakistan prior to commercial go-live.',
      },
    ],
  },
};

export default function PolicyPage({ type = 'privacy' }) {
  const doc = POLICY_CONTENT[type] || POLICY_CONTENT.privacy;

  useEffect(() => {
    document.title = `${doc.title} — VELMONT`;
  }, [doc.title]);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="editorial-container max-w-3xl space-y-3">
          <p className="overline-label">Information</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            {doc.title}
          </h1>
          <p className="text-sm text-[#5C544B]">{doc.subtitle}</p>
        </div>
      </section>

      <section className="editorial-container py-14 lg:py-20 max-w-3xl space-y-8">
        {doc.sections.map((sec) => (
          <div key={sec.heading} className="space-y-2 border-b border-[#E5DFD5] pb-7 last:border-b-0">
            <h2 className="font-display text-xl font-medium text-[#1E1B18]">{sec.heading}</h2>
            <p className="text-[15px] leading-relaxed text-[#5C544B]">{sec.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
