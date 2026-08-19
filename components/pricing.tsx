'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Lock, CheckCircle, HandCoins } from 'lucide-react';

const steps = [
  { id: 1, icon: Wallet, title: "Agree & Fund", desc: "Buyer and worker agree on terms. Buyer funds the project upfront." },
  { id: 2, icon: Lock, title: "Escrow Hold", desc: "Oja holds the funds securely in escrow. The worker knows the money is safe." },
  { id: 3, icon: CheckCircle, title: "Job Completed", desc: "The worker finishes the job and the buyer approves the work." },
  { id: 4, icon: HandCoins, title: "Payment Released", desc: "Funds are instantly released to the worker. Oja takes a flat 10% fee." },
];

export function Pricing() {
  const [activeStep, setActiveStep] = useState(0);

  const MARKETPLACE_URL = process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app';
  const WORKER_PORTAL_URL = process.env.NEXT_PUBLIC_WORKER_PORTAL_URL || 'https://oja-worker-s-portal.vercel.app';

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-6">Simple, fair pricing.</h2>
          <p className="text-xl text-gray-600">
            No hidden fees. Total transparency. Our escrow system protects both parties until the job is done right.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">

          {/* Interactive Steps */}
          <div className="flex-1 w-full">
            <div className="relative">
              {/* Vertical line connecting steps */}
              <div className="absolute left-8 top-8 bottom-8 w-1 bg-gray-100 rounded-full hidden md:block" />

              <div className="space-y-6">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === activeStep;

                  return (
                    <button
                      key={step.id}
                      onClick={() => setActiveStep(index)}
                      className={`relative w-full flex items-start gap-6 p-6 rounded-2xl transition-all text-left border ${isActive ? 'bg-oja-light border-oja-secondary/20 shadow-sm' : 'bg-white border-transparent hover:bg-gray-50'}`}
                    >
                      <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shrink-0 transition-colors duration-500 ${isActive ? 'bg-oja-secondary text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                        <Icon size={28} />
                      </div>
                      <div>
                        <h3 className={`text-xl font-bold mb-2 transition-colors ${isActive ? 'text-oja-dark' : 'text-gray-600'}`}>
                          {step.title}
                        </h3>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <p className="text-gray-600 pb-2">{step.desc}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="flex-1 w-full grid sm:grid-cols-2 gap-6">
            <div className="clay-dark text-white p-8 relative overflow-hidden group border border-white/5">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-oja-primary rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <h3 className="text-2xl font-serif font-bold mb-2">For Buyers</h3>
              <div className="text-4xl font-bold text-oja-accent mb-6">0% <span className="text-lg text-gray-300 font-normal">fee</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Free to post jobs</li>
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Free to browse</li>
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Escrow protection included</li>
              </ul>
              <a
                href={MARKETPLACE_URL}
                className="w-full py-3 bg-white text-oja-dark rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg active:scale-95 text-center inline-block"
              >
                Find Help
              </a>
            </div>

            <div className="clay-panel text-oja-dark p-8 relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-oja-secondary rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity" />
              <h3 className="text-2xl font-serif font-bold mb-2">For Workers</h3>
              <div className="text-4xl font-bold mb-6">10% <span className="text-lg text-gray-500 font-normal">flat fee</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Free to list services</li>
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Keep 90% of earnings</li>
                <li className="flex gap-3"><CheckCircle size={20} className="text-oja-secondary shrink-0" /> Guaranteed payout</li>
              </ul>
              <a
                href={WORKER_PORTAL_URL}
                className="w-full py-3 bg-oja-dark text-white rounded-xl font-bold hover:bg-black transition-colors shadow-lg active:scale-95 text-center inline-block"
              >
                Offer Services
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
