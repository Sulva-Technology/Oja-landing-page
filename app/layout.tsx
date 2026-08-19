import type {Metadata} from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Oja Marketplace',
  description: 'Find trusted help. Find real work.',
  openGraph: {
    title: 'Oja Marketplace',
    description: 'Find trusted help. Find real work.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oja Marketplace',
    description: 'Find trusted help. Find real work.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
