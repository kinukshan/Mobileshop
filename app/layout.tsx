import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SkipNav from '@/components/layout/SkipNav';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'MobileZone Colombo | Best Mobile Phones in Sri Lanka',
  description: 'Shop the latest smartphones in Colombo, Sri Lanka. iPhone, Samsung, Xiaomi, and OPPO with local brand warranty. Direct Galle Road pickup or Colombo delivery.',
  metadataBase: new URL('https://mobilezone.lk'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-neutral font-sans`}>
      <body className="antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900" suppressHydrationWarning>
        {/* Skip Navigation Link for accessibility screening */}
        <SkipNav />

        {/* Global Nav Banner */}
        <Header />

        {/* Primary landmark Content section */}
        <main id="main-content" className="flex-grow transition-opacity duration-150 animate-fade-in focus:outline-hidden">
          {children}
        </main>

        {/* Informative Footer */}
        <Footer />
      </body>
    </html>
  );
}
