import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from './SectionHeading';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer: "Most business websites are completed within 3–7 days depending on the project requirements."
  },
  {
    question: "Will my website work on mobile devices?",
    answer: "Yes. Every website I build is fully responsive and works on mobile, tablet and desktop."
  },
  {
    question: "Can you redesign an existing website?",
    answer: "Yes. I can redesign and modernize existing websites."
  },
  {
    question: "Do you provide support after delivery?",
    answer: "Yes. I provide minor updates and support after delivery."
  },
  {
    question: "How can I contact you?",
    answer: "You can contact me through WhatsApp or the Contact section."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 md:px-12 max-w-4xl mx-auto overflow-hidden">
      <SectionHeading title="Frequently Asked Questions (FAQ)" />
      
      <div className="mt-16 space-y-4">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold-500/50"
          >
            <button
              onClick={() => toggleOpen(i)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
            >
              <h3 className="text-white font-bold tracking-wide pr-4">
                {faq.question}
              </h3>
              <div
                className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-gold-500/20 bg-gold-500/10 text-gold-500 transition-transform duration-300 ${
                  openIndex === i ? 'rotate-180 bg-gold-500 text-black border-gold-500' : ''
                }`}
              >
                <ChevronDown size={18} strokeWidth={2.5} />
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  id={`faq-answer-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 text-zinc-400 text-sm font-light leading-relaxed">
                    <div className="w-full h-px bg-zinc-800 mb-4" />
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
