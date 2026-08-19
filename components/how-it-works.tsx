'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, UserCheck, CreditCard, Wrench, CalendarCheck, DollarSign } from 'lucide-react';

export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<'buyers' | 'workers'>('buyers');

  const buyerSteps = [
    { icon: Search, title: "Find the Right Help", desc: "Search trusted professionals and compare reviews, prices, and availability." },
    { icon: UserCheck, title: "Book with Confidence", desc: "Chat, agree on details, and hire instantly through our secure platform." },
    { icon: CreditCard, title: "Pay Securely", desc: "Funds are held in escrow and only released when the job is done right." }
  ];

  const workerSteps = [
    { icon: Wrench, title: "List Your Services", desc: "Create a free profile showcasing your skills, past work, and rates." },
    { icon: CalendarCheck, title: "Accept Jobs", desc: "Get requests from local buyers and accept the jobs that fit your schedule." },
    { icon: DollarSign, title: "Get Paid Guaranteed", desc: "Escrow protection means you know the funds are there before you start." }
  ];

  const activeSteps = activeTab === 'buyers' ? buyerSteps : workerSteps;

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-6">How Oja Works</h2>
          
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
              className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors ${activeTab === 'buyers' ? 'text-gray-800 drop-shadow-sm' : 'text-gray-500 hover:text-gray-600'}`}
            >
              For Buyers
            </button>
            <button 
              onClick={() => setActiveTab('workers')}
              className={`relative z-10 px-8 py-3 rounded-full font-bold transition-colors ${activeTab === 'workers' ? 'text-gray-800 drop-shadow-sm' : 'text-gray-500 hover:text-gray-600'}`}
            >
              For Workers
            </button>
          </div>
        </div>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-3 gap-8 relative z-10"
            >
              {activeSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex flex-col items-center text-center p-6"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-oja-light flex items-center justify-center mb-6 shadow-sm text-oja-primary relative group">
                      <div className="absolute inset-0 bg-oja-primary/10 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300" />
                      <Icon size={36} className="relative z-10" />
                    </div>
                    <h3 className="text-xl font-bold text-oja-dark mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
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
