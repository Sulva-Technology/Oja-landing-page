import Link from 'next/link';
import { MARKETPLACE_URL, WORKER_PORTAL_URL, SUPPORT_EMAIL, TERMS_URL, PRIVACY_URL } from '@/lib/links';

const linkCls = 'hover:text-white transition-colors';

export function Footer() {
  const hasSupport = SUPPORT_EMAIL || TERMS_URL || PRIVACY_URL;
  return (
    <footer className="bg-oja-dark text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 inline-flex">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute w-5 h-5 rounded-full border-2 border-white -translate-x-1.5 opacity-80" />
                <div className="absolute w-5 h-5 rounded-full border-2 border-oja-accent translate-x-1.5 opacity-80" />
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight">Oja</span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
              Book ID-checked local professionals and pay through escrow — released only when the job is done.
            </p>
          </div>

          <nav aria-label="Product">
            <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/60">Product</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="#how-it-works" className={linkCls}>How it works</Link></li>
              <li><Link href="#pricing" className={linkCls}>Pricing &amp; fees</Link></li>
              <li><Link href="#categories" className={linkCls}>Categories</Link></li>
              <li><a href={MARKETPLACE_URL} className={linkCls}>Find help</a></li>
              <li><a href={WORKER_PORTAL_URL} className={linkCls}>Offer a service</a></li>
            </ul>
          </nav>

          {hasSupport && (
            <nav aria-label="Support">
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider text-white/60">Support</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                {SUPPORT_EMAIL && <li><a href={`mailto:${SUPPORT_EMAIL}`} className={linkCls}>Contact us</a></li>}
                {TERMS_URL && <li><a href={TERMS_URL} className={linkCls}>Terms of Service</a></li>}
                {PRIVACY_URL && <li><a href={PRIVACY_URL} className={linkCls}>Privacy Policy</a></li>}
              </ul>
            </nav>
          )}
        </div>

        <div className="pt-8 border-t border-white/10 text-gray-400 text-xs">
          <p>© {new Date().getFullYear()} Oja. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
