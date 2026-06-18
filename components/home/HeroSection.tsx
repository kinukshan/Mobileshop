import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      aria-label="Welcome banner" 
      className="relative bg-gradient-to-br from-slate-100 via-white to-slate-100 py-16 md:py-24 border-b border-slate-200 overflow-hidden"
    >
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Localization Badge */}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/15 text-primary text-xs font-extrabold uppercase tracking-wider mb-6 shadow-xs border border-primary/10">
              <svg className="w-3.5 h-3.5 text-accent animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Colombo, Sri Lanka Premium Retailer
            </span>

            {/* LCP Optimized Semantic H1 */}
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-none tracking-tight max-w-2xl font-sans"
              id="hero-heading"
            >
              Best Mobile Phones <br />
              <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-700">in Sri Lanka</span> at Genuine Prices
            </h1>

            {/* Supporting description */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Shop 100% genuine Apple, Samsung, Xiaomi, and OPPO smartphones with official brand warranties at our physical store in Colombo 3 or order online for secure next-day delivery.
            </p>

            {/* Dual Call to Actions (Touch Target Complaint) */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-4 w-full">
              <Link
                href="#products"
                className="inline-flex items-center justify-center font-bold rounded-lg transition-transform hover:scale-105 duration-150 min-h-[46px] min-w-[130px] cursor-pointer text-center bg-slate-900 text-white hover:bg-slate-800 px-7 py-3 text-base shadow-md"
                aria-label="Browse featured mobile phones in stock"
              >
                Explore Stock
              </Link>
              
              <Link
                href="/customers"
                className="inline-flex items-center justify-center font-bold rounded-lg transition-transform hover:scale-105 duration-150 min-h-[46px] min-w-[130px] cursor-pointer text-center border-2 border-slate-900 text-slate-900 hover:bg-slate-100 px-7 py-3 text-base"
                aria-label="View customer database dashboard"
              >
                Customer Hub
              </Link>
            </div>
          </div>

          {/* Right Floating Device Mockup (Hidden on lower viewports, styled for professional polish) */}
          <div className="hidden lg:col-span-5 lg:flex justify-center relative">
            <div className="relative w-72 h-[480px] bg-slate-800 rounded-[48px] border-8 border-slate-900 shadow-2xl overflow-hidden transform hover:rotate-2 hover:scale-105 transition-all duration-300">
              {/* Dynamic Island top sensor */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-slate-800 rounded-full absolute right-4"></div>
                <div className="w-1.5 h-1.5 bg-blue-900/40 rounded-full absolute left-4"></div>
              </div>
              
              {/* Internal Screen Graphics */}
              <div className="h-full w-full bg-gradient-to-b from-slate-900 via-primary-dark to-slate-900 p-6 flex flex-col justify-between text-white relative">
                {/* Visual Status Bar */}
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400 font-mono mt-1">
                  <span>09:41</span>
                  <div className="flex gap-1 items-center">
                    <span>5G</span>
                    <div className="w-4 h-2.5 border border-slate-400 rounded-xs p-0.5 flex">
                      <div className="w-full h-full bg-slate-400"></div>
                    </div>
                  </div>
                </div>

                {/* Simulated Content Card */}
                <div className="my-auto text-center flex flex-col items-center">
                  <span className="text-4xl mb-4">📱</span>
                  <span className="text-xs text-primary-light uppercase tracking-widest font-mono font-bold">New Arrival</span>
                  <p className="text-xl font-bold mt-1 text-slate-100 font-sans">iPhone 15 Pro Max</p>
                  <p className="text-xs text-slate-300 mt-2">Titanium Strength • LKR 425,000</p>
                  <span className="mt-4 bg-accent/90 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    In Stock
                  </span>
                </div>

                {/* Simple interface elements */}
                <div className="w-full bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-200 uppercase tracking-tight">Active Warranty</span>
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">100% Genuine</span>
                </div>
              </div>
            </div>
            {/* Absolute badge overlay */}
            <div className="absolute -bottom-4 -left-4 bg-white hover:shadow-lg border border-slate-200/80 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-md transform -rotate-3 transition-transform">
              <span className="text-2xl">⚡</span>
              <div>
                <span className="block text-xs font-black text-slate-900 uppercase">Next-Day Delivery</span>
                <span className="block text-[10px] text-slate-500">Colombo & Island-wide</span>
              </div>
            </div>
          </div>

        </div>

        {/* Immediate trust signals */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto border-t border-slate-200 pt-8 text-neutral-900">
          <div className="flex flex-col items-center p-4 bg-white/60 rounded-xl border border-slate-100 hover:shadow-xs transition-shadow">
            <span className="text-2xl font-black text-primary font-mono leading-none">100%</span>
            <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider font-sans">Genuine Products</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/60 rounded-xl border border-slate-100 hover:shadow-xs transition-shadow">
            <span className="text-2xl font-black text-primary font-mono leading-none">LKR 0</span>
            <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider font-sans">Colombo Delivery Fee</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/60 rounded-xl border border-slate-100 hover:shadow-xs transition-shadow">
            <span className="text-2xl font-black text-primary font-mono leading-none">1 Year</span>
            <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider font-sans">Brand Warranty</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/60 rounded-xl border border-slate-100 hover:shadow-xs transition-shadow">
            <span className="text-2xl font-black text-primary font-mono leading-none">24 Hr</span>
            <span className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider font-sans">Customer Support</span>
          </div>
        </div>

      </div>
    </section>
  );
}
