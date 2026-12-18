import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareText, X, Send, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { FAQS } from '../../data/faqs';
import { SITE_CONFIG } from '../../data/siteConfig';
import { buildWhatsAppUrl } from '../../utils/formatters';

const SUGGESTED_QUESTIONS = [
  'How can I place an order?',
  'What payment options are available?',
  'Do you offer Cash on Delivery?',
  'How long does delivery take?',
  'Can I purchase gift sets?',
  'What is your return policy?',
];

function findFaqAnswer(input) {
  const q = input.toLowerCase().trim();
  const exact = FAQS.find((f) => f.question.toLowerCase() === q);
  if (exact) return exact.answer;

  let best = null;
  let bestScore = 0;
  for (const faq of FAQS) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (q.includes(kw)) score += kw.includes(' ') ? 3 : 2;
    }
    if (q.includes(faq.category.toLowerCase())) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  if (best && bestScore >= 2) return best.answer;

  return `Thank you for your question. This assistant currently answers common store FAQs using predefined responses (live AI integration is ready to connect later). For personal assistance with sizing, orders, or corporate gifting, please reach our concierge on WhatsApp at ${SITE_CONFIG.whatsappNumber}.`;
}

export default function Chatbot() {
  const isOpen = useStore((s) => s.isChatbotOpen);
  const toggleChatbot = useStore((s) => s.toggleChatbot);
  const closeChatbot = useStore((s) => s.closeChatbot);

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Welcome to ${SITE_CONFIG.brandName} Client Support. Select a quick question below or type an inquiry about orders, delivery in Pakistan, Cash on Delivery, or gift sets.`,
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = findFaqAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      { id: `a-${Date.now() + 1}`, role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Support Trigger */}
      <button
        type="button"
        onClick={toggleChatbot}
        aria-label={isOpen ? 'Close support chat' : 'Open customer support FAQ chat'}
        className="fixed bottom-5 right-5 z-40 w-12 h-12 sm:w-13 sm:h-13 bg-[#1E1B18] hover:bg-[#8E6D45] text-[#FAF8F4] shadow-[0_8px_24px_rgba(30,27,24,0.22)] flex items-center justify-center transition-colors cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" strokeWidth={1.6} />
        ) : (
          <MessageSquareText className="w-5 h-5" strokeWidth={1.6} />
        )}
      </button>

      {/* Support Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="VELMONT FAQ Support Assistant"
            className="fixed bottom-20 right-4 sm:right-5 z-40 w-[calc(100vw-2rem)] sm:w-[375px] max-h-[540px] h-[72vh] bg-[#FAF8F4] border border-[#D1C7B8] shadow-[0_20px_50px_rgba(30,27,24,0.2)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <header className="px-5 py-4 bg-[#1E1B18] text-[#FAF8F4] flex items-center justify-between shrink-0">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase">
                  {SITE_CONFIG.brandName} Support
                </p>
                <p className="text-[11px] text-[#C4A67C] mt-0.5">
                  FAQ Assistant · Predefined Responses
                </p>
              </div>
              <button
                type="button"
                onClick={closeChatbot}
                aria-label="Close support chat"
                className="p-1 text-[#CFC6BB] hover:text-[#FAF8F4] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </header>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F4]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#1E1B18] text-[#FAF8F4]'
                        : 'bg-[#F3EFE8] text-[#2C2723] border border-[#E5DFD5]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Suggested Quick Prompts */}
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#83796E]">
                  Common Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="text-left text-[11px] px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#8E6D45] text-[#2C2723] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
              <div ref={endRef} />
            </div>

            {/* Direct WhatsApp Bridge */}
            <div className="px-4 py-2 bg-[#F3EFE8] border-t border-[#E5DFD5] flex items-center justify-between text-[11px] text-[#5C544B]">
              <span>Need a personal response?</span>
              <a
                href={buildWhatsAppUrl("Hello, I need assistance from VELMONT customer support.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E1B18] hover:text-[#8E6D45]"
              >
                WhatsApp
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-[#FAF8F4] border-t border-[#E5DFD5] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Type your support question"
                className="flex-1 px-3 py-2 text-xs bg-[#FFFFFF] border border-[#D1C7B8] text-[#1E1B18] placeholder:text-[#83796E] focus:outline-none focus:border-[#8E6D45]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2 bg-[#1E1B18] hover:bg-[#8E6D45] text-[#FAF8F4] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
