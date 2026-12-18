import { useState, useEffect } from 'react';
import { MessageCircle, Mail, Clock, MapPin, Check } from 'lucide-react';
import { toast } from 'sonner';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/formatters';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'General Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — VELMONT';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      toast.error('Please enter your name and message.');
      return;
    }
    setSubmitted(true);
    toast.success('Inquiry preview saved. Reach us directly on WhatsApp for fastest reply.');
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="editorial-container max-w-3xl space-y-3">
          <p className="overline-label">Client Concierge</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#5C544B] leading-relaxed">
            Questions about sizing, gift sets, delivery timelines across Pakistan, or corporate gifting? Our team is here to assist.
          </p>
        </div>
      </section>

      <section className="editorial-container py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3EFE8] border border-[#E5DFD5] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={1.7} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]">
                    WhatsApp Concierge
                  </p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#5C544B] hover:text-[#8E6D45] underline underline-offset-4"
                  >
                    {SITE_CONFIG.whatsappNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3EFE8] border border-[#E5DFD5] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.6} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-[#5C544B] hover:text-[#8E6D45]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="text-[11px] text-[#83796E]">Placeholder — replace with live inbox</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3EFE8] border border-[#E5DFD5] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.6} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]">
                    Support Hours
                  </p>
                  <p className="text-sm text-[#5C544B]">{SITE_CONFIG.businessHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3EFE8] border border-[#E5DFD5] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#8E6D45]" strokeWidth={1.6} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]">
                    Service Area
                  </p>
                  <p className="text-sm text-[#5C544B]">{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl("Hello VELMONT, I have a question regarding your collection.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              Chat Directly on WhatsApp
            </a>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F3EFE8] border border-[#E5DFD5] p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-[#FAF8F4] border border-[#D1C7B8] flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#3F5B48]" />
                </div>
                <h2 className="font-display text-2xl font-medium text-[#1E1B18]">
                  Message Ready (Preview Mode)
                </h2>
                <p className="text-sm text-[#5C544B] max-w-md mx-auto">
                  Connect this form to your preferred email/CRM endpoint before launch. For immediate assistance today, click below to message us on WhatsApp.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello VELMONT, my name is ${form.name}. Topic: ${form.topic}. Message: ${form.message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Send via WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-xl font-medium text-[#1E1B18]">
                  Send an Inquiry
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-3 bg-[#FAF8F4] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-3 bg-[#FAF8F4] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-3 bg-[#FAF8F4] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                      Subject
                    </label>
                    <select
                      id="c-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-3.5 py-3 bg-[#FAF8F4] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                    >
                      <option>General Inquiry</option>
                      <option>Order Tracking</option>
                      <option>Curated &amp; Corporate Gift Sets</option>
                      <option>Returns &amp; Exchanges</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs uppercase tracking-[0.1em] text-[#5C544B] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-3 bg-[#FAF8F4] border border-[#D1C7B8] text-sm focus:outline-none focus:border-[#1E1B18]"
                  />
                </div>

                <button type="submit" className="btn-primary">
                  Submit Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
