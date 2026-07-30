import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqData } from '../data/faq';
import { ScrollReveal } from './ScrollReveal';

export const FAQ = () => {
  const [openId, setOpenId] = useState(faqData[0].id);

  return (
    <section className="py-32 bg-brand-bg">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Frequently asked questions</h2>
        </ScrollReveal>

        <div className="space-y-4">
          {faqData.map((faq, idx) => (
            <ScrollReveal key={faq.id} delay={idx * 0.1}>
              <div 
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
                data-cursor="view"
              >
                <button
                  className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                >
                  <span className="text-xl font-bold text-brand-dark">{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openId === faq.id ? 'bg-brand-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {openId === faq.id ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-6 text-gray-600 text-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
