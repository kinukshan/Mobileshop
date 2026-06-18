import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <div className="sticky top-0 z-50 w-full flex flex-col">
      {/* Top Utility Bar - Professional Polish Design */}
      <div className="bg-slate-900 text-white px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-xs font-medium border-b border-slate-800">
        <div className="flex gap-4 sm:gap-6 items-center">
          <span>Island-wide Delivery in Sri Lanka 🇱🇰</span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="hidden sm:inline">Support: +94 11 234 5678</span>
        </div>
        <div className="flex gap-4 items-center font-mono text-[10px]">
          <span className="bg-primary px-2.5 py-0.5 rounded-sm uppercase tracking-wider font-extrabold text-white">Exchange Offer</span>
          <span className="bg-emerald-600 px-2.5 py-0.5 rounded-sm uppercase tracking-wider font-extrabold text-white">Verified Shop</span>
        </div>
      </div>

      {/* Main Navigation */}
      <header role="banner" className="h-16 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all duration-150">
        <div className="w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Brand Logo & Linking */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md p-1 font-bold text-xl text-primary font-sans leading-none tracking-tight hover:text-primary-dark transition-colors"
            aria-label="MobileZone Colombo Home Page"
          >
            {/* Inline SVG - Zero external network request */}
            <svg className="w-8 h-8 text-accent animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" id="logo-svg">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            <span className="flex items-baseline">
              Mobile<span className="text-accent">Zone</span>
              <span className="text-[10px] font-semibold text-slate-400 font-mono ml-1 uppercase">Colombo</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-slate-600">
            <Link href="/" className="hover:text-primary transition-colors focus-visible:outline-primary p-1 rounded-sm" id="nav-home">
              Home
            </Link>
            <Link href="/#products" className="hover:text-primary transition-colors focus-visible:outline-primary p-1 rounded-sm" id="nav-products">
              Smartphones
            </Link>
            <Link href="/customers" className="hover:text-primary transition-colors focus-visible:outline-primary p-1 rounded-sm" id="nav-customers">
              Registry Dashboard
            </Link>
            <a href="#footer" className="hover:text-primary transition-colors focus-visible:outline-primary p-1 rounded-sm" id="nav-contact">
              Contact Us
            </a>
          </nav>

          {/* Hotlines */}
          <div className="hidden md:flex items-center gap-1.5 font-mono text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-full">
            <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="font-extrabold text-slate-800" aria-label="Call Mobile Zone hotline: +94 11 234 5678">+94 11 234 5678</span>
          </div>

          {/* Pure-CSS Responsive Mobile Navigation Trigger */}
          <details className="md:hidden relative group">
            <summary
              className="flex items-center justify-center w-10 h-10 text-slate-700 bg-slate-50 border border-slate-150 rounded-lg cursor-pointer list-none focus-visible:outline-primary"
              aria-label="Toggle mobile menu"
              id="mobile-menu-trigger"
            >
              <svg className="w-6 h-6 outline-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="12" x2="21" y2="12" className="group-open:hidden" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </summary>
            <nav aria-label="Mobile navigation dropdown" className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-150 rounded-xl shadow-xl flex flex-col p-2.5 z-50">
              <Link href="/" className="px-4 py-3.5 hover:bg-slate-50 hover:text-primary rounded-lg text-sm font-semibold text-slate-700 transition-colors">
                Home
              </Link>
              <Link href="/#products" className="px-4 py-3.5 hover:bg-slate-50 hover:text-primary rounded-lg text-sm font-semibold text-slate-700 transition-colors">
                Smartphones
              </Link>
              <Link href="/customers" className="px-4 py-3.5 hover:bg-slate-50 hover:text-primary rounded-lg text-sm font-semibold text-slate-700 transition-colors">
                Registry Dashboard
              </Link>
              <a href="#footer" className="px-4 py-3.5 hover:bg-slate-50 hover:text-primary rounded-lg text-sm font-semibold text-slate-700 transition-colors">
                Contact Us
              </a>
              <div className="border-t border-slate-100 mt-2 pt-2.5 px-4 pb-2">
                <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Hotline</span>
                <a href="tel:+94112345678" className="text-xs font-mono font-bold text-accent hover:underline block mt-1">+94 11 234 5678</a>
              </div>
            </nav>
          </details>

        </div>
      </header>
    </div>
  );
}
