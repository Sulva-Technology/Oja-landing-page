import Link from 'next/link';
import { SUPPORT_EMAIL } from '@/lib/links';

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Shared layout for the legal pages. The draft banner stays until counsel signs off (set NEXT_PUBLIC_LEGAL_FINAL=1 to remove it). */
export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: React.ReactNode; sections: LegalSection[] }) {
  const isFinal = process.env.NEXT_PUBLIC_LEGAL_FINAL === '1';
  return (
    <main className="min-h-screen bg-white text-oja-dark">
      <header className="border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="font-serif font-bold text-2xl tracking-tight">Oja</Link>
          <nav aria-label="Legal" className="flex gap-5 text-sm text-gray-500">
            <Link href="/terms" className="hover:text-oja-dark">Terms</Link>
            <Link href="/privacy" className="hover:text-oja-dark">Privacy</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {!isFinal && (
          <div role="note" className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Draft for legal review.</strong> This text describes how the platform actually works today, but it has not yet been reviewed by a Nigerian
            lawyer. It must be reviewed and approved before launch.
          </div>
        )}
        <h1 className="font-serif text-4xl font-bold mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {updated}</p>
        <div className="text-gray-700 leading-relaxed mb-10">{intro}</div>

        <nav aria-label="Contents" className="mb-10 rounded-2xl bg-gray-50 p-5">
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-oja-dark underline-offset-2 hover:underline">{s.title}</a></li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-8">
              <h2 className="font-serif text-2xl font-bold mb-3">{i + 1}. {s.title}</h2>
              <div className="space-y-3 text-gray-700 leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5">{s.body}</div>
            </section>
          ))}
        </div>

        <p className="mt-12 pt-6 border-t border-gray-100 text-sm text-gray-500">
          Questions? {SUPPORT_EMAIL ? <>Write to <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</> : 'Use the Help section inside the app.'}
        </p>
      </div>
    </main>
  );
}
