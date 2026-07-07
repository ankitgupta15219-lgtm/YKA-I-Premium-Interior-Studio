import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { Plus, Minus, MessageSquare, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-luxury-sand text-luxury-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: FAQ Editorial intro (Col Span 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24" id="faq-editorial-block">
            <span className="text-xs font-mono tracking-[0.25em] text-gold-accent uppercase font-semibold block mb-2">
              Architectural Transparency
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-luxury-charcoal font-medium tracking-tight mb-6">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-0.5 bg-gold-accent mb-6" />
            <p className="text-zinc-600 text-sm leading-relaxed mb-8 font-sans">
              We believe a successful project relies on flawless communication and rigid clarity. Here are responses to the most common questions our Udaipur clients raise regarding budgets, structural materials, timelines, and consultation stages.
            </p>

            {/* Micro Call to action card */}
            <div className="bg-white rounded-xl p-6 border border-zinc-200/80 shadow-md">
              <div className="flex gap-4 items-center mb-4">
                <div className="p-2 bg-luxury-sand rounded-lg border border-zinc-200 text-gold-accent">
                  <MessageSquare size={16} />
                </div>
                <h4 className="text-sm font-sans font-semibold text-zinc-900 tracking-wide uppercase">
                  Have a custom query?
                </h4>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                Our architectural consultants are available for physical sessions at our Adarsh Nagar studio.
              </p>
              <a
                href="#contact"
                className="text-xs font-mono font-semibold text-gold-accent hover:text-gold-hover uppercase tracking-wider flex items-center gap-1 group"
              >
                <span>Write to our Studio</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Block: Accordion List (Col Span 7) */}
          <div className="lg:col-span-7 space-y-4" id="faq-accordions">
            {FAQS.map((faq, idx) => {
              const isOpen = faq.id === openFaqId;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  key={faq.id}
                  className={`rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-white border-gold-accent shadow-md'
                      : 'bg-white/50 border-zinc-200/60 hover:border-zinc-300 hover:bg-white'
                  }`}
                  id={`faq-accordion-card-${faq.id}`}
                >
                  {/* Accordion Toggle Header */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 sm:p-7 flex justify-between items-center gap-4 cursor-pointer outline-none focus:outline-none"
                    aria-expanded={isOpen}
                    id={`faq-trigger-${faq.id}`}
                  >
                    <span className={`text-sm sm:text-base font-serif font-semibold tracking-tight transition-colors ${
                      isOpen ? 'text-gold-accent' : 'text-zinc-900'
                    }`}>
                      {faq.question}
                    </span>
                    <span className={`p-1.5 rounded-full border flex-shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-gold-accent/10 border-gold-accent/20 text-gold-accent'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-400'
                    }`}>
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  {/* Accordion Content Block with expanding motion */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                        id={`faq-answer-block-${faq.id}`}
                      >
                        <div className="px-6 pb-6 sm:px-7 sm:pb-7 border-t border-zinc-50 pt-4">
                          <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 font-sans">
                            {faq.answer}
                          </p>
                          
                          {/* category tag */}
                          <div className="mt-4 flex justify-end">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 bg-zinc-50 px-2 py-1 rounded border border-zinc-150">
                              Topic: {faq.category}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
