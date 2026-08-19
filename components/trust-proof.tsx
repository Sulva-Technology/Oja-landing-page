'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { Star, ShieldCheck, Lock } from 'lucide-react';
import Image from 'next/image';

const Testimonials = [
  { name: "Sarah J.", role: "Homeowner", text: "Oja made finding a reliable plumber so easy. The escrow feature gave me complete peace of mind.", rating: 5, img: "https://picsum.photos/seed/sarah/100/100" },
  { name: "David M.", role: "Freelance Designer", text: "I've doubled my client base since joining. Getting paid is guaranteed, which takes away all the stress.", rating: 5, img: "https://picsum.photos/seed/david/100/100" },
  { name: "Elena R.", role: "Event Planner", text: "Incredible talent pool. I hired a photographer last minute and the quality was outstanding.", rating: 5, img: "https://picsum.photos/seed/elena/100/100" },
  { name: "Marcus T.", role: "Electrician", text: "The platform is fair and transparent. I love being able to build my reputation with verified reviews.", rating: 5, img: "https://picsum.photos/seed/marcus/100/100" },
];

function Counter({ target, label }: { target: number, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-oja-accent mb-2">
        {count.toLocaleString()}{target >= 100 ? '+' : '%'}
      </div>
      <div className="text-sm md:text-base font-medium text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export function TrustProof() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    setStartX(pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  const onDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - (carouselRef.current.offsetLeft || 0);
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-24 bg-oja-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-white/10 pb-16">
          <Counter target={12000} label="Verified Workers" />
          <Counter target={98} label="Satisfaction" />
          <Counter target={50000} label="Jobs Completed" />
          <div className="text-center flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 text-oja-secondary mb-2">
              <ShieldCheck size={32} />
              <Lock size={32} />
            </div>
            <div className="text-sm md:text-base font-medium text-gray-400 uppercase tracking-wider">Fully Secure</div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-12 flex items-end justify-between">
          <h2 className="text-3xl md:text-5xl font-serif font-bold">Trusted by thousands</h2>
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => { if(carouselRef.current) carouselRef.current.scrollBy({ left: -350, behavior: 'smooth' })}}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              &larr;
            </button>
            <button 
              onClick={() => { if(carouselRef.current) carouselRef.current.scrollBy({ left: 350, behavior: 'smooth' })}}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div 
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar cursor-grab active:cursor-grabbing"
          onMouseDown={startDrag}
          onMouseLeave={stopDrag}
          onMouseUp={stopDrag}
          onMouseMove={onDrag}
          onTouchStart={startDrag}
          onTouchEnd={stopDrag}
          onTouchMove={onDrag}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {Testimonials.map((t, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] bg-white/5 border border-white/10 p-8 rounded-3xl snap-start shrink-0 select-none">
              <div className="flex text-oja-accent mb-4">
                {[...Array(t.rating)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-200 mb-6 italic">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-4">
                <Image src={t.img} alt={t.name} width={48} height={48} className="rounded-full pointer-events-none" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <span className="text-sm text-gray-400">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
