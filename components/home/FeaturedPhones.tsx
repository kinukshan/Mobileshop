'use client';

import React, { useState, useMemo } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import PhoneCard from '../ui/PhoneCard';
import { phones } from '@/lib/phones';

export default function FeaturedPhones() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeBrand, setActiveBrand] = useState('All');

  const uniqueBrands = useMemo(() => {
    const brands = phones.map(p => p.brand);
    return ['All', ...Array.from(new Set(brands))];
  }, []);

  const filteredPhones = useMemo(() => {
    return phones.filter(phone => {
      const matchBrand = activeBrand === 'All' || phone.brand === activeBrand;
      const matchSearch = 
        phone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phone.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phone.specs.storage.toLowerCase().includes(searchTerm.toLowerCase());
      return matchBrand && matchSearch;
    });
  }, [searchTerm, activeBrand]);

  return (
    <SectionWrapper id="products" headingId="featured-heading" className="bg-slate-50 border-t border-b border-slate-200">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-extrabold text-primary uppercase tracking-widest font-mono bg-primary/10 px-3 py-1 rounded">
          Colombo Local Inventory
        </span>
        <h2 id="featured-heading" className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl mt-3 font-sans">
          Trending in Colombo
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600">
          Explore our physically verified in-stock devices. Prices are updated daily to match competitive Galle Road retail tags with instant email inquiries.
        </p>
      </div>

      {/* Dynamic Search & Category Filtering Bar - Professional Polish */}
      <div className="mb-12 flex flex-col items-center gap-6">
        {/* Search Field */}
        <div className="relative w-full max-w-md">
          <input 
            type="text" 
            placeholder="Search for iPhone, Samsung, Pro Max, storage..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-full py-3 px-5 pl-12 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary shadow-xs transition-shadow"
            aria-label="Search smartphones"
          />
          <span className="absolute left-4 top-3.5 text-slate-400 select-none">🔍</span>
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>

        {/* Brand Tabs */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl" role="tablist" aria-label="Filter by brand">
          {uniqueBrands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              role="tab"
              aria-selected={activeBrand === brand}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-150 min-h-[40px] ${
                activeBrand === brand
                  ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Results */}
      {filteredPhones.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredPhones.map((phone) => (
            <PhoneCard
              key={phone.id}
              phone={phone}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl max-w-xl mx-auto">
          <span className="text-4xl">🔍</span>
          <h3 className="text-lg font-bold text-slate-900 mt-4">No devices found</h3>
          <p className="text-sm text-slate-500 mt-2 px-6">
            {`We couldn't find any smartphones matching "${searchTerm}" under brand "${activeBrand}". Try clearing filters or searching for another model.`}
          </p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveBrand('All'); }}
            className="mt-6 inline-flex items-center justify-center font-bold px-4 py-2 text-xs uppercase bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}
