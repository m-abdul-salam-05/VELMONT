import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleaned) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    toast.success('Welcome to VELMONT. You are on the preview list.');
  };

  return (
    <section className="py-20 lg:py-24 bg-[#F3EFE8] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <p className="overline-label">Private Correspondence</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
            Stay in Good Company.
          </h2>
          <p className="text-sm sm:text-base text-[#5C544B] leading-relaxed max-w-lg mx-auto">
            Be the first to discover new arrivals, seasonal gift boxes, and quiet releases crafted for everyday distinction.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#FAF8F4] border border-[#D1C7B8] text-sm text-[#3F5B48] mt-3">
              <Check className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>Thank you for joining. Sample signup saved locally for preview.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-3 max-w-md mx-auto" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-4 py-3.5 bg-[#FAF8F4] border border-[#D1C7B8] text-sm text-[#1E1B18] placeholder:text-[#83796E] focus:outline-none focus:border-[#1E1B18]"
                />
                <button type="submit" className="btn-primary shrink-0">
                  Subscribe
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
              </div>
              {error && (
                <p className="text-xs text-[#8A3D36] text-left mt-2" role="alert">
                  {error}
                </p>
              )}
              <p className="text-[11px] text-[#83796E] mt-3">
                Respectful, occasional updates only. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
