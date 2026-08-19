'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export function CtaBand() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past the hero section (approx 100vh)
      if (window.scrollY > window.innerHeight && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const MARKETPLACE_URL = process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app';
  const WORKER_PORTAL_URL = process.env.NEXT_PUBLIC_WORKER_PORTAL_URL || 'https://oja-worker-s-portal.vercel.app';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 md:p-6 pointer-events-none flex justify-center"
        >
          <div className="bg-oja-dark text-white shadow-2xl rounded-2xl p-2 md:p-4 pr-12 relative pointer-events-auto flex flex-col sm:flex-row items-center gap-4 max-w-4xl w-full border border-white/10 backdrop-blur-md">
            <button
              onClick={() => { setIsDismissed(true); setIsVisible(false); }}
              className="absolute top-2 right-2 p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex-1 text-center sm:text-left px-4">
              <h4 className="font-serif font-bold text-lg md:text-xl">Ready to get started?</h4>
              <p className="text-sm text-gray-300 hidden sm:block">Join thousands of buyers and workers today.</p>
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <a
                href={MARKETPLACE_URL}
                className="flex-1 sm:flex-none px-6 py-3 bg-oja-accent text-white rounded-xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all text-sm md:text-base whitespace-nowrap text-center inline-block"
              >
                I need help
              </a>
              <a
                href={WORKER_PORTAL_URL}
                className="flex-1 sm:flex-none px-6 py-3 bg-white/10 text-white hover:bg-white/20 rounded-xl font-bold transition-all text-sm md:text-base whitespace-nowrap text-center inline-block"
              >
                I offer a service
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
