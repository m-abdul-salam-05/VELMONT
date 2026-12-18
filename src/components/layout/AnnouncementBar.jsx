import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const messages = SITE_CONFIG.announcements;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [messages.length]);

  const handlePrev = () => setIndex((prev) => (prev - 1 + messages.length) % messages.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % messages.length);

  return (
    <div
      className="bg-[#1E1B18] text-[#F3EFE8] border-b border-[#2C2723]"
      role="region"
      aria-label="Store announcements"
    >
      <div className="editorial-container flex items-center justify-between h-9 sm:h-10 gap-2">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous announcement"
          className="hidden sm:inline-flex items-center justify-center p-1 text-[#A79E92] hover:text-[#FAF8F4] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>

        <div className="relative flex-1 overflow-hidden h-5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="text-[11px] sm:text-xs tracking-[0.06em] font-normal text-center truncate px-1"
            >
              {messages[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next announcement"
          className="hidden sm:inline-flex items-center justify-center p-1 text-[#A79E92] hover:text-[#FAF8F4] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
