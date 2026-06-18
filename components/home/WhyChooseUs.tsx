import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';

export default function WhyChooseUs() {
  const points = [
    {
      title: '100% Original Products',
      description: 'We import directly from international hubs. No refurbished or counterfeit models guaranteed.',
      icon: (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      )
    },
    {
      title: 'Manufacturer Warranty',
      description: 'Every phone is backed by an official regional brand warranty, valid in authorized repair centers.',
      icon: (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      )
    },
    {
      title: 'Express Delivery Colombo',
      description: 'Receive secure, hand-carried delivery within Colombo 1-15 limits in under 24 hours at LKR 0 fee.',
      icon: (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13"/>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
          <circle cx="5.5" cy="18.5" r="2.5"/>
          <circle cx="18.5" cy="18.5" r="2.5"/>
        </svg>
      )
    },
    {
      title: 'Authorized Local Retailer',
      description: 'Physical showroom on Galle Road, Colombo 3. Inspect before you purchase with card machines available.',
      icon: (
        <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      )
    }
  ];

  return (
    <SectionWrapper id="why-us" headingId="why-us-heading" className="bg-slate-50 border-y border-slate-100/60">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-primary uppercase tracking-wider font-mono">
          Premier Customer Service
        </span>
        <h2 id="why-us-heading" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-1.5 font-sans">
          Why Choose MobileZone?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600">
          We pride ourselves on providing the absolute best retail and shipping experience, establishing trust with thousands of local buyers in Colombo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {points.map((point, index) => (
          <div 
            key={index} 
            className="bg-white border border-slate-150 p-6 rounded-xl hover:border-primary/40 transition-colors shadow-xs"
            id={`usp-${index}`}
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5" aria-hidden="true">
              {point.icon}
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {point.title}
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {point.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
