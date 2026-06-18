import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md bg-white p-8 md:p-12 border border-slate-200 rounded-2xl shadow-xs">
        <span className="text-4xl">⚠️</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-4 leading-none font-sans">
          Route Not Found
        </h1>
        <p className="text-sm text-slate-500 mt-3 leading-relaxed">
          The requested page does not exist or has been moved from MobileZone Colombo. Discover our official catalogues right on the main hub.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg text-sm transition-colors"
          >
            Back to Home Interface
          </Link>
        </div>
      </div>
    </div>
  );
}
