import React from 'react';

export default function BrandsSection() {
  return (
    <section aria-label="Our authorized brands" className="bg-white border-b border-slate-100 py-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only" id="brands-heading">Authorized Retail Brands</h2>
        <div className="flex flex-wrap items-center justify-around gap-8 md:gap-12 text-slate-400">
          
          {/* Apple Concept SVG */}
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors" title="Apple Authorized Shop">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" aria-hidden="true" id="apple-logo-svg">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.07.08 2.2-.56 2.95-1.39z"/>
            </svg>
            <span className="font-bold tracking-tight text-slate-700 font-sans">APPLE</span>
          </div>

          {/* Samsung Concept SVG */}
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors" title="Samsung Store Colombo">
            <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24" aria-hidden="true" id="samsung-logo-svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" className="hidden"/>
              <text x="2" y="16" className="text-[10px] font-black tracking-tighter" fill="currentColor">SAMSUNG</text>
            </svg>
          </div>

          {/* Xiaomi Concept SVG */}
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors" title="Xiaomi Authorised Dealer">
            <span className="w-8 h-8 flex items-center justify-center bg-slate-400 text-white rounded-lg font-bold text-xs font-sans tracking-tight leading-none">mi</span>
            <span className="font-extrabold tracking-tight text-slate-700 font-sans">XIAOMI</span>
          </div>

          {/* OPPO Concept SVG */}
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors" title="OPPO Mobile Shop Store">
            <svg className="w-16 h-8 text-current" viewBox="0 0 500 200" fill="currentColor" aria-hidden="true" id="oppo-logo-svg">
              <path d="M100 0C44.7 0 0 44.7 0 100s44.7 100 100 100 100-44.7 100-100S155.3 0 100 0zm0 162.5c-34.5 0-62.5-28-62.5-62.5S65.5 37.5 100 37.5 162.5 65.5 162.5 100 134.5 162.5 100 162.5zm300-162.5c-55.3 0-100 44.7-100 100s44.7 100 100 100 100-44.7 100-100S455.3 0 400 0zm0 162.5c-34.5 0-62.5-28-62.5-62.5S365.5 37.5 400 37.5 462.5 65.5 462.5 100 434.5 162.5 400 162.5zm-150-50c0-13.8 11.2-25 25-25s25 11.2 25 25v50h37.5v-50c0-34.5-28-62.5-62.5-62.5S175 85.5 175 120v25h37.5v-32.5z" className="hidden"/>
              <text x="2" y="140" className="text-[120px] font-bold tracking-widest font-sans" fill="currentColor">OPPO</text>
            </svg>
          </div>

          {/* Realme Concept SVG */}
          <div className="flex items-center gap-1.5 hover:text-slate-900 transition-colors" title="Realme Authorized Dealer Srilanka">
            <span className="w-7 h-7 bg-amber-400 text-slate-900 flex items-center justify-center font-black rounded-sm text-sm">r</span>
            <span className="font-extrabold tracking-tight text-slate-700 font-sans">realme</span>
          </div>

        </div>
      </div>
    </section>
  );
}
