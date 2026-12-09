import type {Metadata} from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Oja — Book trusted local professionals',
  description: 'Book ID-checked plumbers, electricians, cleaners and more in Nigeria. Pay through escrow; money is released only when the job is done.',
  openGraph: {
    title: 'Oja — Book trusted local professionals',
    description: 'ID-checked professionals. Escrow-protected payments.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oja — Book trusted local professionals',
    description: 'ID-checked professionals. Escrow-protected payments.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
