'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Lock, CheckCircle, HandCoins, ChevronRight, ArrowRight } from 'lucide-react';

const steps = [
  { id: 1, icon: Wallet, title: "Agree & Fund", desc: "Buyer and worker agree on terms. Buyer funds the project upfront into Oja's secure escrow vault.", color: "bg-blue-500", light: "bg-blue-50 text-blue-600" },
  { id: 2, icon: Lock, title: "Escrow Hold", desc: "Oja holds the funds securely. The worker knows the money is real and guaranteed before starting.", color: "bg-teal-500", light: "bg-teal-50 text-teal-600" },
  { id: 3, icon: CheckCircle, title: "Job Completed", desc: "The worker finishes the job and submits completion. The buyer reviews and approves the work.", color: "bg-violet-500", light: "bg-violet-50 text-violet-600" },
  { id: 4, icon: HandCoins, title: "Payment Released", desc: "Funds are instantly released to the worker. Oja takes a flat 10% fee — fully transparent.", color: "bg-emerald-500", light: "bg-emerald-50 text-emerald-600" },
];

export function Pricing() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance steps every 3s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const MARKETPLACE_URL = process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app';
  const WORKER_PORTAL_URL = process.env.NEXT_PUBLIC_WORKER_PORTAL_URL || 'https://oja-worker-s-portal.vercel.app';

  return (
    <section id="pricing" className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-violet-50 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-6 border border-violet-100"
          >
            <ChevronRight size={12} /> Transparent Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-6"
          >
            Simple, fair pricing.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500"
          >
            No hidden fees. Total transparency. Our escrow system protects both parties until the job is done right.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-14 items-start">

          {/* Interactive Steps */}
          <div className="flex-1 w-full">
            {/* Progress bar */}
            <div className="h-1 bg-gray-100 rounded-full mb-8 overflow-hidden">
              <motion.div
                className="h-full bg-oja-primary rounded-full"
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
            </div>

            <div className="space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeStep;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={`relative w-full flex items-start gap-5 p-5 rounded-2xl transition-all text-left border ${isActive ? 'bg-oja-light border-oja-secondary/20 shadow-md' : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-100'}`}
                  >
                    <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? `${step.color} text-white shadow-lg` : `${step.light}`}`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-black uppercase tracking-wider ${isActive ? 'text-oja-primary' : 'text-gray-400'}`}>Step {step.id}</span>
                      </div>
                      <h3 className={`text-lg font-bold transition-colors leading-tight ${isActive ? 'text-oja-dark' : 'text-gray-500'}`}>
                        {step.title}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="text-gray-500 text-sm pb-1 mt-1 leading-relaxed">{step.desc}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {isActive && (
                      <div className={`w-1.5 self-stretch rounded-full shrink-0 ${step.color}`} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="flex-1 w-full grid sm:grid-cols-2 gap-6">
            <div className="clay-dark text-white p-8 relative overflow-hidden group border border-white/5 flex flex-col">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex-1">
                <span className="text-xs font-black uppercase tracking-wider text-teal-400 mb-4 block">For Buyers</span>
                <div className="text-5xl font-black text-oja-accent mb-1">0%</div>
                <p className="text-gray-400 text-sm mb-8">Zero fees for finding help.</p>
                <ul className="space-y-3 mb-10">
                  {['Free to post jobs', 'Free to browse pros', 'Escrow protection included', 'Dispute resolution support'].map(item => (
                    <li key={item} className="flex gap-3 text-sm">
                      <CheckCircle size={16} className="text-teal-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={MARKETPLACE_URL}
                className="w-full py-3.5 bg-white text-oja-dark rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg active:scale-95 text-center text-sm flex items-center justify-center gap-2 group/btn"
              >
                Find Help <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="clay-panel text-oja-dark p-8 relative overflow-hidden group flex flex-col">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-200/40 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex-1">
                <span className="text-xs font-black uppercase tracking-wider text-oja-primary mb-4 block">For Workers</span>
                <div className="text-5xl font-black text-oja-dark mb-1">10%</div>
                <p className="text-gray-400 text-sm mb-8">Flat fee, only when you earn.</p>
                <ul className="space-y-3 mb-10">
                  {['Free to register & list', 'Keep 90% of earnings', 'Guaranteed payout, always', 'Build a verified profile'].map(item => (
                    <li key={item} className="flex gap-3 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-oja-secondary shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={WORKER_PORTAL_URL}
                className="w-full py-3.5 bg-oja-dark text-white rounded-xl font-bold hover:bg-black transition-colors shadow-lg active:scale-95 text-center text-sm flex items-center justify-center gap-2 group/btn"
              >
                Offer Services <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
