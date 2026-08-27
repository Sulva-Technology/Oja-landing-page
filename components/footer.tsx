'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Globe, Send, CheckCircle } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-oja-dark text-white border-t border-white/10">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-1">Stay in the loop</h3>
            <p className="text-gray-400 text-sm">Platform updates, new features and service tips — no spam.</p>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <CheckCircle size={18} />
              You&apos;re subscribed!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-center gap-0 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-l-xl px-5 py-3 text-sm outline-none focus:bg-white/15 transition-colors w-full md:w-72"
              />
              <button
                type="submit"
                className="bg-oja-accent hover:bg-yellow-500 text-white px-5 py-3 rounded-r-xl font-bold text-sm transition-all active:scale-95 flex items-center gap-2 shrink-0"
              >
                <Send size={14} />
                <span className="hidden sm:inline">Subscribe</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 inline-flex">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute w-5 h-5 rounded-full border-2 border-white -translate-x-1.5 opacity-80" />
                <div className="absolute w-5 h-5 rounded-full border-2 border-oja-accent translate-x-1.5 opacity-80" />
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight">Oja</span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed text-sm">
              The premium marketplace connecting skilled workers with people who need things done — securely and transparently.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-oja-accent hover:border-transparent transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/60">Product</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing & Fees</Link></li>
              <li><Link href="#categories" className="hover:text-white transition-colors">Browse Categories</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Trust & Safety</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/60">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/60">Support</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Dispute Resolution</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-gray-500 text-xs gap-4">
          <p>© {new Date().getFullYear()} Oja Marketplace Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
            <Globe size={14} />
            <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
