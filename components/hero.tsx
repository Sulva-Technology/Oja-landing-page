'use client';

import { MARKETPLACE_URL, WORKER_PORTAL_URL } from '@/lib/links';

import { motion } from 'motion/react';
import { Search, MapPin, ChevronDown, ShieldCheck, Users, Zap } from 'lucide-react';
import { Component, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('./hero-3d'), { ssr: false });

/** The 3D backdrop is decoration. If WebGL is missing or it throws, the page must still render. */
class Decoration extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const trustStats = [
  { icon: ShieldCheck, value: 'Escrow', label: 'Money held until you confirm the job' },
  { icon: Users, value: 'ID-checked', label: 'Every listed worker is reviewed' },
  { icon: Zap, value: 'Naira', label: 'Pay by card or transfer (Paystack)' },
];

export function Hero() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const popularSearches = [
    "Cleaning", "Plumbing", "Electrical", "Painting", "Carpentry"
  ];

  const filteredSearches = popularSearches.filter(s =>
    searchValue === '' || s.toLowerCase().includes(searchValue.toLowerCase())
  );

  const scrollToNext = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-[var(--color-oja-dark)] text-white overflow-hidden flex flex-col items-center justify-center pt-24 pb-12">
      <Decoration>
        <Hero3D />
      </Decoration>

      {/* Ambient glow rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/3" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-12 flex-1 flex flex-col items-center justify-center">
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          Escrow-protected payments, ID-checked workers
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight"
        >
          Find trusted help.
          <br />
          <span className="bg-gradient-to-r from-[var(--color-oja-accent)] via-yellow-300 to-[var(--color-oja-secondary)] bg-clip-text text-transparent">
            Find real work.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          The marketplace connecting skilled workers with people who need things done — securely and transparently, with your payment held safely in escrow until the work is done.
        </motion.p>

        {/* Dual CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-10"
        >
          <a
            href={MARKETPLACE_URL}
            className="skeuomorphic-btn text-oja-dark w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all inline-block text-center shadow-2xl"
          >
            I need help
          </a>
          <a
            href={WORKER_PORTAL_URL}
            className="liquid-glass text-white w-full sm:w-auto px-8 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all inline-block text-center"
          >
            I offer a service
          </a>
        </motion.div>

        {/* Trust stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10"
        >
          {trustStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex items-center gap-2 text-sm text-white/70">
                <Icon size={14} className="text-[var(--color-oja-accent)] shrink-0" />
                <span className="font-bold text-white">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Live Search Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full max-w-2xl mx-auto relative"
        >
          <div className={`liquid-glass rounded-3xl flex items-center p-2 transition-all duration-300 ${searchFocused ? 'ring-4 ring-white/30 shadow-2xl' : ''}`}>
            <div className="flex-1 flex items-center px-4 gap-3 border-r border-white/20">
              <Search className="text-white/60" size={18} />
              <input
                type="text"
                placeholder="What service do you need?"
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/50 py-2 md:py-3 text-sm"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              />
            </div>
            <div className="hidden md:flex flex-1 items-center px-4 gap-3">
              <MapPin className="text-white/60" size={18} />
              <input
                type="text"
                placeholder="Location"
                className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/50 py-2 md:py-3 text-sm"
              />
            </div>
            <a
              href={`${MARKETPLACE_URL}?q=${encodeURIComponent(searchValue)}`}
              aria-label="Search"
              className="skeuomorphic-btn text-oja-dark p-3 md:px-6 md:py-3 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <span className="hidden md:inline">Search</span>
              <Search className="md:hidden" size={18} />
            </a>
          </div>

          {/* Search Dropdown */}
          {searchFocused && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden text-left z-20"
            >
              <div className="p-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Trending Searches</span>
                {searchValue && (
                  <span className="text-xs text-gray-400">{filteredSearches.length} result{filteredSearches.length !== 1 ? 's' : ''}</span>
                )}
              </div>
              <ul className="py-2">
                {(filteredSearches.length > 0 ? filteredSearches : popularSearches).map((term, i) => (
                  <li key={i}>
                    <button
                      onMouseDown={() => setSearchValue(term)}
                      className="w-full text-left px-5 py-3 hover:bg-gray-50 text-gray-700 flex items-center gap-3 transition-colors text-sm"
                    >
                      <Search size={14} className="text-gray-400 shrink-0" />
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/80 transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.button>
    </section>
  );
}
