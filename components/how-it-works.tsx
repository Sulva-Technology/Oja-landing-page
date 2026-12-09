'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, UserCheck, CreditCard, Wrench, CalendarCheck, DollarSign, ChevronRight } from 'lucide-react';

export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<'buyers' | 'workers'>('buyers');

  const buyerSteps = [
    { icon: Search, title: "Find the Right Help", desc: "Search trusted professionals and compare reviews and prices, and see who covers your area.", color: "from-blue-500 to-cyan-500", textColor: "text-blue-500" },
    { icon: UserCheck, title: "Book with Confidence", desc: "Send a booking request, chat about the details, and the worker accepts. Nothing is charged until they do.", color: "from-teal-500 to-emerald-500", textColor: "text-teal-500" },
    { icon: CreditCard, title: "Pay Securely", desc: "You pay into escrow. The money is released only when you confirm the job is done — and if there is a problem, you can open a dispute.", color: "from-violet-500 to-purple-500", textColor: "text-violet-500" },
  ];

  const workerSteps = [
    { icon: Wrench, title: "List Your Services", desc: "Create a free profile with your skills, location and rates, and get your ID verified.", color: "from-orange-500 to-amber-500", textColor: "text-orange-500" },
    { icon: CalendarCheck, title: "Accept Jobs", desc: "Get requests from local buyers and accept the jobs that fit your schedule and expertise.", color: "from-teal-500 to-emerald-500", textColor: "text-teal-500" },
    { icon: DollarSign, title: "Get Paid Guaranteed", desc: "The client pays into escrow before you start, so you know the money is there. It is paid to your bank when they confirm.", color: "from-emerald-500 to-green-500", textColor: "text-emerald-500" },
  ];

  const activeSteps = activeTab === 'buyers' ? buyerSteps : workerSteps;

  return (
    <section id="how-it-works" className="py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider mb-6 border border-teal-100"
          >
            <ChevronRight size={12} /> Simple & Transparent
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-8"
          >
            How Oja Works
          </motion.h2>

          <div className="inline-flex p-1.5 rounded-full relative skeuomorphic-track">
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-full skeuomorphic-btn"
              initial={false}
              animate={{
                width: 'calc(50% - 6px)',
                x: activeTab === 'buyers' ? 0 : '100%'
              }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            />
            <button
              onClick={() => setActiveTab('buyers')}
              className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors ${activeTab === 'buyers' ? 'text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
            >
              For Buyers
            </button>
            <button
              onClick={() => setActiveTab('workers')}
              className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors ${activeTab === 'workers' ? 'text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
            >
              For Workers
            </button>
          </div>
        </div>

        <div className="relative min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid md:grid-cols-3 gap-8 relative z-10"
            >
              {/* Step connector line */}
              <div className="hidden md:block absolute top-12 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

              {activeSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: index * 0.12, duration: 0.5 }}
                    className="flex flex-col items-center text-center p-6 group"
                  >
                    <div className="relative mb-6">
                      {/* Step number */}
                      <div className="absolute -top-2 -right-2 z-10 w-6 h-6 rounded-full bg-oja-dark text-white text-[10px] font-black flex items-center justify-center shadow-md">
                        {index + 1}
                      </div>
                      <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.color} p-0.5 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                        <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center">
                          <Icon size={36} className={`${step.textColor}`} />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-oja-dark mb-3">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
