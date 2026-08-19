import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { HowItWorks } from '@/components/how-it-works';
import { CategoryGrid } from '@/components/category-grid';
import { TrustProof } from '@/components/trust-proof';
import { FeaturedWorkers } from '@/components/featured-workers';
import { Pricing } from '@/components/pricing';
import { FAQ } from '@/components/faq';
import { Footer } from '@/components/footer';
import { CtaBand } from '@/components/cta-band';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <CategoryGrid />
      <TrustProof />
      <FeaturedWorkers />
      <Pricing />
      <FAQ />
      <Footer />
      <CtaBand />
    </main>
  );
}
