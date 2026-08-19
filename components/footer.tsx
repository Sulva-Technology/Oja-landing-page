'use client';

import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-oja-dark text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 inline-flex">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute w-5 h-5 rounded-full border-2 border-white -translate-x-1.5 opacity-80" />
                <div className="absolute w-5 h-5 rounded-full border-2 border-oja-accent translate-x-1.5 opacity-80" />
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight">Oja</span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-sm">
              The premium marketplace connecting skilled workers with people who need things done, securely and transparently.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oja-accent transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oja-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-oja-accent transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Product</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#how-it-works" className="hover:text-oja-accent transition-colors">How it Works</Link></li>
              <li><Link href="#pricing" className="hover:text-oja-accent transition-colors">Pricing & Fees</Link></li>
              <li><Link href="#categories" className="hover:text-oja-accent transition-colors">Browse Categories</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Trust & Safety</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-oja-accent transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Press</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Dispute Resolution</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-oja-accent transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Oja Marketplace Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0 cursor-pointer hover:text-white transition-colors">
            <Globe size={16} />
            <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
