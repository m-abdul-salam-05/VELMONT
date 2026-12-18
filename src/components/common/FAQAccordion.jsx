import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <div className="divide-y divide-[#E5DFD5] border-y border-[#E5DFD5]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-display text-[15px] sm:text-base font-medium text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
                {item.question}
              </span>
              <span className="shrink-0 w-7 h-7 flex items-center justify-center border border-[#D1C7B8] text-[#1E1B18] group-hover:border-[#8E6D45] group-hover:text-[#8E6D45] transition-colors">
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
                ) : (
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-[#5C544B]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
