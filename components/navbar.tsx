'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className={`fixed left-0 right-0 z-50 transition-all duration-500 flex justify-center pointer-events-none ${scrolled ? 'top-4 px-4 md:top-6' : 'top-0 px-0'}`}>
        <header
          className={`pointer-events-auto w-full transition-all duration-500 flex items-center justify-between ${scrolled
            ? 'max-w-5xl bg-white/90 backdrop-blur-md shadow-xl border border-black/5 text-oja-dark py-3 px-6 md:px-8 rounded-full'
            : 'max-w-7xl bg-transparent text-white py-6 px-6 md:px-8 rounded-none'
            }`}
        >
          <Link href="/" className="flex items-center gap-2 z-50">
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Vesica Logo */}
              <div className={`absolute w-5 h-5 rounded-full border-2 ${scrolled ? 'border-oja-primary' : 'border-white'} -translate-x-1.5 opacity-80`} />
              <div className={`absolute w-5 h-5 rounded-full border-2 ${scrolled ? 'border-oja-secondary' : 'border-oja-accent'} translate-x-1.5 opacity-80`} />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">Oja</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            <Link href="#how-it-works" className="hover:opacity-70 transition-opacity">How it Works</Link>
            <Link href="#categories" className="hover:opacity-70 transition-opacity">Categories</Link>
            <Link href="#pricing" className="hover:opacity-70 transition-opacity">Pricing</Link>
            <div className="flex items-center gap-4 ml-4">
              <a
                href={`${process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app'}/auth/signin`}
                className="hover:opacity-70 transition-opacity"
              >
                Log In
              </a>
              <a
                href={`${process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app'}/auth/signup`}
                className={`px-5 py-2.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 ${scrolled
                  ? 'bg-oja-accent text-white shadow-md'
                  : 'bg-white text-oja-dark'
                  }`}
              >
                Sign Up
              </a>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} className={scrolled ? 'text-oja-dark' : 'text-oja-dark'} /> : <Menu size={24} />}
          </button>
        </header>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 w-full h-screen bg-white text-oja-dark pt-28 px-6 flex flex-col gap-6 text-lg font-medium shadow-2xl md:hidden z-40"
          >
            <Link href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it Works</Link>
            <Link href="#categories" onClick={() => setMobileMenuOpen(false)}>Categories</Link>
            <Link href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <hr className="border-gray-100" />
            <a
              href={`${process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app'}/auth/signin`}
              className="text-left py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </a>
            <a
              href={`${process.env.NEXT_PUBLIC_MARKETPLACE_URL || 'https://oja-marketplace.vercel.app'}/auth/signup`}
              className="bg-oja-accent text-white px-6 py-3 rounded-xl font-semibold shadow-md active:scale-95 transition-transform w-full text-center inline-block"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign Up
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
