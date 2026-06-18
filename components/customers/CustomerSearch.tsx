'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export default function CustomerSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [term, setTerm] = useState(searchParams.get('search') || '');

  // Handle debouncing inside useEffect
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', '1'); // Always reset to page 1 on new filter
      if (term) {
        params.set('search', term);
      } else {
        params.delete('search');
      }

      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`);
      });
    }, 300); // 300ms debounce

    return () => clearTimeout(handler);
  }, [term, pathname, router, searchParams]);

  return (
    <div className="mb-8" role="search" id="customer-search-module">
      <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-4">
        <div>
          <label htmlFor="search-input" className="block text-sm font-bold text-slate-700 font-sans">
            Search Customer Directory
          </label>
        </div>
        
        {/* ARIA Live region to inform users about search pending states */}
        <div aria-live="polite" className="text-xs font-mono font-semibold text-slate-500">
          {isPending ? 'Syncing results with database...' : 'Direct queries online.'}
        </div>
      </div>

      <div className="relative">
        <input
          type="search"
          id="search-input"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          aria-describedby="search-helper-text"
          placeholder="Query by customer name, phone models, email, or Colombo district..."
          className="w-full min-h-[48px] px-4 py-2.5 rounded-lg border-2 border-slate-200 text-slate-800 bg-white placeholder-slate-400 focus:border-primary focus:outline-hidden text-sm sm:text-base transition-colors font-sans shadow-xs"
        />
        <div className="absolute right-3.5 top-3 text-slate-400" aria-hidden="true">
          <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      
      <p id="search-helper-text" className="text-xs text-slate-400 mt-2 font-mono">
        Filter registry records. Results update dynamically on change.
      </p>
    </div>
  );
}
