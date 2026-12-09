'use client';

import { motion } from 'motion/react';
import { BadgeCheck, Banknote, Lock, Scale } from 'lucide-react';

// What the platform actually does today. No invented user counts, ratings or testimonials.
const guarantees = [
  { icon: Lock, title: 'Escrow on every job', text: 'You pay into escrow through Paystack after the worker accepts. The worker only starts once the money is secured, and it is released only when you confirm — or automatically after the review window if you do nothing.' },
  { icon: BadgeCheck, title: 'ID-checked workers', text: 'Workers upload a government-issued ID that our team reviews by hand. Only approved workers appear in search.' },
  { icon: Scale, title: 'Human dispute review', text: 'If something goes wrong, either side can open a dispute. Funds stay frozen while our team reviews both sides and decides — a full refund or a release.' },
  { icon: Banknote, title: 'Paid straight to the bank', text: 'Workers add a Nigerian bank account that we verify with the bank. After confirmation, earnings are paid out automatically — no wallet to manage.' },
];

export function TrustProof() {
  return (
    <section className="py-24 bg-oja-dark text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold mb-4"
          >
            Built so nobody gets cheated.
          </motion.h2>
          <p className="text-gray-400 text-lg">The protections are part of how every booking works, not an add-on.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl bg-white/5 border border-white/10 p-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                <g.icon size={22} className="text-oja-accent" />
              </div>
              <h3 className="font-bold text-lg mb-2">{g.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{g.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
