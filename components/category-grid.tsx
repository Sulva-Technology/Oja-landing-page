'use client';

import { motion } from 'motion/react';
import { Home, Sparkles, GraduationCap, PartyPopper, Scissors, MonitorSmartphone, Car, Paintbrush } from 'lucide-react';

const categories = [
  { name: "Home Repair", icon: Home, color: "text-blue-600", bg: "bg-blue-100", bento: "md:col-span-2 md:row-span-2 flex-col justify-center", iconSize: 48 },
  { name: "Cleaning", icon: Sparkles, color: "text-teal-600", bg: "bg-teal-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28 },
  { name: "Tutoring", icon: GraduationCap, color: "text-purple-600", bg: "bg-purple-100", bento: "md:col-span-1 md:row-span-2 flex-col justify-center items-center", iconSize: 36 },
  { name: "Events", icon: PartyPopper, color: "text-orange-600", bg: "bg-orange-100", bento: "md:col-span-2 md:row-span-1 flex-row items-center gap-6", iconSize: 32 },
  { name: "Beauty", icon: Scissors, color: "text-pink-600", bg: "bg-pink-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28 },
  { name: "Tech Help", icon: MonitorSmartphone, color: "text-indigo-600", bg: "bg-indigo-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28 },
  { name: "Auto Repair", icon: Car, color: "text-red-600", bg: "bg-red-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28 },
  { name: "Design", icon: Paintbrush, color: "text-yellow-600", bg: "bg-yellow-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28 },
];

export function CategoryGrid() {
  const MARKETPLACE_URL = process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app';

  return (
    <section id="categories" className="py-24 bg-oja-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-4">Popular Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl">Find skilled professionals for any task, big or small. Get it done today.</p>
          </div>
          <a
            href={MARKETPLACE_URL}
            className="text-oja-primary font-semibold hover:text-oja-secondary transition-colors whitespace-nowrap inline-block"
          >
            View All Categories &rarr;
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[180px] gap-4 md:gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.a
                key={index}
                href={MARKETPLACE_URL}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.95 }}
                className={`group flex p-6 bg-white rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden relative ${cat.bento}`}
              >
                <div className={`rounded-full ${cat.bg} ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${cat.bento.includes('col-span-2') && cat.bento.includes('row-span-2') ? 'w-24 h-24 absolute -right-4 -bottom-4 opacity-50' :
                  cat.bento.includes('row-span-1') && cat.bento.includes('flex-row') ? 'w-16 h-16 shrink-0' :
                    'w-16 h-16'
                  }`}>
                  <Icon size={cat.iconSize} />
                </div>
                <div className={`${cat.bento.includes('col-span-2') && cat.bento.includes('row-span-2') ? 'z-10 text-left' :
                  cat.bento.includes('row-span-1') && cat.bento.includes('flex-row') ? 'text-left' :
                    'text-center'
                  }`}>
                  <span className={`font-bold text-oja-dark ${cat.bento.includes('col-span-2') && cat.bento.includes('row-span-2') ? 'text-4xl' : cat.bento.includes('flex-row') ? 'text-2xl' : 'text-lg'}`}>{cat.name}</span>
                  {cat.bento.includes('col-span-2') && cat.bento.includes('row-span-2') && (
                    <p className="text-gray-500 mt-2 text-lg">Top rated experts in your area.</p>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
