'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { 
    q: "How does the escrow system work?", 
    a: "When a buyer hires a worker, the agreed-upon funds are transferred to Oja's secure escrow account. The money is held safely until the worker completes the job. Once the buyer approves the work, the funds are instantly released to the worker. This ensures workers get paid and buyers get what they paid for."
  },
  { 
    q: "Are the workers verified?", 
    a: "Yes. All workers undergo a background check and identity verification process before they can offer services on Oja. Look for the 'Verified' badge on a worker's profile for added peace of mind."
  },
  { 
    q: "What if there is a dispute?", 
    a: "If there's a disagreement about the completed work, our dedicated resolution team will step in. Because the funds are held in escrow, we can fairly mediate and ensure a proper outcome based on the initial agreement and evidence of work."
  },
  { 
    q: "How do I get paid as a worker?", 
    a: "Once a job is marked as complete and approved by the buyer, funds are released from escrow to your Oja wallet. You can then withdraw these funds directly to your connected bank account instantly."
  },
  { 
    q: "Is Oja available in my city?", 
    a: "We are currently operating in major metropolitan areas across the US and rapidly expanding. You can enter your zip code on the signup page to see if we have active buyers and workers in your area."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#E0E5EC]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-6 text-shadow-sm">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`transition-all duration-300 ${isOpen ? 'neumorphic-inset' : 'neumorphic hover:scale-[1.01]'}`}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-bold text-oja-dark text-lg pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`shrink-0 ${isOpen ? 'text-oja-secondary' : 'text-oja-primary'}`}
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-700 leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
