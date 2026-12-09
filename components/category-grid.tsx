'use client';

import { MARKETPLACE_URL } from '@/lib/links';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Home, Sparkles, Wrench, Zap, Hammer, Paintbrush, Snowflake, Truck, ArrowRight } from 'lucide-react';

const categories = [
  { name: "Plumbing", icon: Wrench, color: "text-blue-600", bg: "bg-blue-50", border: "hover:border-blue-200", glow: "group-hover:shadow-blue-100", bento: "md:col-span-2 md:row-span-2 flex-col justify-end", iconSize: 48, blurb: "Leaks, pipes, taps, water heaters" },
  { name: "Cleaning", icon: Sparkles, color: "text-teal-600", bg: "bg-teal-50", border: "hover:border-teal-200", glow: "group-hover:shadow-teal-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28, blurb: "Home & office" },
  { name: "Electrical", icon: Zap, color: "text-yellow-600", bg: "bg-yellow-50", border: "hover:border-yellow-200", glow: "group-hover:shadow-yellow-100", bento: "md:col-span-1 md:row-span-2 flex-col justify-center items-center", iconSize: 36, blurb: "Wiring, inverters, generators" },
  { name: "Handyman", icon: Hammer, color: "text-orange-600", bg: "bg-orange-50", border: "hover:border-orange-200", glow: "group-hover:shadow-orange-100", bento: "md:col-span-2 md:row-span-1 flex-row items-center gap-6", iconSize: 32, blurb: "Repairs, assembly and odd jobs" },
  { name: "Painting", icon: Paintbrush, color: "text-pink-600", bg: "bg-pink-50", border: "hover:border-pink-200", glow: "group-hover:shadow-pink-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28, blurb: "Interior, exterior, POP" },
  { name: "Carpentry", icon: Home, color: "text-indigo-600", bg: "bg-indigo-50", border: "hover:border-indigo-200", glow: "group-hover:shadow-indigo-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28, blurb: "Furniture, doors, wardrobes" },
  { name: "AC & Appliance Repair", icon: Snowflake, color: "text-cyan-600", bg: "bg-cyan-50", border: "hover:border-cyan-200", glow: "group-hover:shadow-cyan-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28, blurb: "ACs, fridges, washers" },
  { name: "Moving & Delivery", icon: Truck, color: "text-red-600", bg: "bg-red-50", border: "hover:border-red-200", glow: "group-hover:shadow-red-100", bento: "md:col-span-1 md:row-span-1 flex-col justify-center items-center", iconSize: 28, blurb: "House moves and errands" },
];

export function CategoryGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="categories" className="py-28 bg-oja-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-bold text-gray-500 uppercase tracking-wider mb-4"
            >
              Browse by Category
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-4"
            >
              Popular Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 text-lg max-w-xl"
            >
              Find skilled professionals for any task, big or small.
            </motion.p>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href={MARKETPLACE_URL}
            className="flex items-center gap-2 text-oja-primary font-bold hover:gap-3 transition-all whitespace-nowrap group"
          >
            View All Categories <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[180px] gap-4 md:gap-5">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            const isHero = cat.bento.includes('col-span-2') && cat.bento.includes('row-span-2');
            const isWide = cat.bento.includes('col-span-2') && cat.bento.includes('row-span-1');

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
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group flex p-6 bg-white rounded-[32px] shadow-sm hover:shadow-xl ${cat.glow} border border-gray-100/80 ${cat.border} transition-all duration-300 overflow-hidden relative ${cat.bento}`}
              >
                {/* Background icon watermark for hero cell */}
                {isHero && (
                  <div className={`absolute -right-6 -bottom-6 opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.12]`}>
                    <Icon size={140} className={cat.color} />
                  </div>
                )}

                <div className={`rounded-2xl ${cat.bg} flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300 shrink-0 ${isHero ? 'w-20 h-20' : isWide ? 'w-16 h-16' : 'w-14 h-14'}`}>
                  <Icon size={cat.iconSize} className={cat.color} />
                </div>

                <div className={`${isWide && !isHero ? 'text-left' : isHero ? 'z-10 text-left' : 'text-center'}`}>
                  <span className={`font-bold text-oja-dark leading-tight block ${isHero ? 'text-4xl mb-2' : isWide ? 'text-2xl' : 'text-base mt-1'}`}>
                    {cat.name}
                  </span>
                  {isHero && (
                    <p className="text-gray-400 text-base mb-4">ID-checked professionals, paid only when you confirm.</p>
                  )}
                  <span className={`text-xs font-semibold ${cat.color} opacity-80`}>{cat.blurb}</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
