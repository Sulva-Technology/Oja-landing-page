'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, MapPin, X } from 'lucide-react';
import Image from 'next/image';

const Workers = [
  { id: 1, name: "Michael T.", skill: "Master Plumber", rating: 4.9, reviews: 124, price: 85, location: "New York, NY", img: "https://picsum.photos/seed/mike/300/300", bio: "Over 15 years of experience in residential and commercial plumbing. Fully licensed and insured." },
  { id: 2, name: "Jessica L.", skill: "Interior Designer", rating: 5.0, reviews: 89, price: 120, location: "Los Angeles, CA", img: "https://picsum.photos/seed/jess/300/300", bio: "Creating beautiful, functional spaces that reflect your personal style. Specializing in modern minimal." },
  { id: 3, name: "Robert K.", skill: "Electrician", rating: 4.8, reviews: 210, price: 95, location: "Chicago, IL", img: "https://picsum.photos/seed/rob/300/300", bio: "Quick, safe, and reliable electrical services. Available for emergency calls 24/7." },
  { id: 4, name: "Amanda P.", skill: "Event Photographer", rating: 4.9, reviews: 156, price: 150, location: "Miami, FL", img: "https://picsum.photos/seed/amanda/300/300", bio: "Capturing life's most precious moments with a natural, candid documentary style." },
  { id: 5, name: "Daniel S.", skill: "Landscaping", rating: 4.7, reviews: 302, price: 60, location: "Austin, TX", img: "https://picsum.photos/seed/dan/300/300", bio: "Transforming outdoor spaces into beautiful retreats. Lawn care, hardscaping, and design." },
];

export function FeaturedWorkers() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedWorker, setSelectedWorker] = useState<typeof Workers[0] | null>(null);

  const MARKETPLACE_URL = process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app';

  return (
    <section className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-oja-dark mb-4">Top Rated Pros</h2>
            <p className="text-gray-600 text-lg">Work with the best talent in your area.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => { if (carouselRef.current) carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' }) }}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors text-oja-dark"
            >
              &larr;
            </button>
            <button
              onClick={() => { if (carouselRef.current) carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' }) }}
              className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors text-oja-dark"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {Workers.map((worker) => (
            <motion.div
              key={worker.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedWorker(worker)}
              className="min-w-[280px] md:min-w-[320px] bg-white rounded-3xl p-6 shadow-sm border border-gray-100 snap-start shrink-0 cursor-pointer hover:shadow-md transition-shadow group"
            >
              <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square">
                <Image src={worker.img} alt={worker.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-oja-dark flex items-center gap-1 shadow-sm">
                  <ShieldCheck size={14} className="text-oja-secondary" /> Verified
                </div>
              </div>
              <h3 className="text-xl font-bold text-oja-dark mb-1">{worker.name}</h3>
              <p className="text-oja-primary font-medium mb-3">{worker.skill}</p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-oja-accent" fill="currentColor" />
                  <span className="font-bold text-gray-900">{worker.rating}</span>
                  <span className="text-gray-400 text-sm">({worker.reviews})</span>
                </div>
                <div className="font-bold text-gray-900">
                  ${worker.price}<span className="text-sm font-normal text-gray-500">/hr</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedWorker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWorker(null)}
              className="absolute inset-0 bg-oja-dark/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedWorker(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
              <div className="relative h-64 w-full">
                <Image src={selectedWorker.img} alt={selectedWorker.name} fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-oja-secondary/10 text-oja-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck size={14} /> Background Checked
                  </span>
                  <span className="flex items-center gap-1 text-gray-500 text-sm">
                    <MapPin size={14} /> {selectedWorker.location}
                  </span>
                </div>
                <h3 className="text-3xl font-serif font-bold text-oja-dark mb-1">{selectedWorker.name}</h3>
                <p className="text-oja-primary font-medium text-lg mb-4">{selectedWorker.skill}</p>
                <p className="text-gray-600 mb-8 leading-relaxed">{selectedWorker.bio}</p>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl mb-6">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Starting at</div>
                    <div className="text-2xl font-bold text-oja-dark">${selectedWorker.price}/hr</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">Rating</div>
                    <div className="flex items-center gap-1 text-lg font-bold text-oja-dark">
                      <Star size={20} className="text-oja-accent" fill="currentColor" /> {selectedWorker.rating}
                    </div>
                  </div>
                </div>

                <a
                  href={`${MARKETPLACE_URL}/auth/signup`}
                  className="w-full py-4 bg-oja-dark text-white rounded-xl font-bold text-lg hover:bg-black transition-colors shadow-lg active:scale-95 text-center inline-block"
                >
                  Sign up to book {selectedWorker.name.split(' ')[0]}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
