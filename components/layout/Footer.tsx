import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer" role="contentinfo" className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          
          {/* Column 1: Brand & Identity */}
          <div className="space-y-4">
            <span className="flex items-center gap-2.5 font-bold text-xl text-white font-sans leading-none tracking-tight">
              <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                <line x1="12" y1="18" x2="12.01" y2="18"/>
              </svg>
              <span className="flex items-baseline">
                Mobile<span className="text-accent">Zone</span>
                <span className="text-[10px] font-semibold text-slate-500 font-mono ml-1 uppercase">Colombo</span>
              </span>
            </span>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Sri Lanka&apos;s premier retail shop for 100% original smartphones, international warranties, and express deliveries across Colombo. 🇱🇰
            </p>
            <div className="text-xs text-slate-500 font-sans space-y-1 pt-2">
              <p className="font-bold text-slate-400">Headquarters Address:</p>
              <p>123 Galle Road, Colombo 3, Western Province, 00300, Sri Lanka</p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono" id="footer-links-heading">
              Useful Resources
            </h3>
            <nav aria-labelledby="footer-links-heading" className="flex flex-col gap-3 text-sm">
              <Link href="/" className="hover:text-white transition-colors py-0.5 focus-visible:outline-accent" id="footer-link-home">
                Home Interface
              </Link>
              <Link href="/#products" className="hover:text-white transition-colors py-0.5 focus-visible:outline-accent" id="footer-link-products">
                Featured Smartphones
              </Link>
              <Link href="/customers" className="hover:text-white transition-colors py-0.5 focus-visible:outline-accent" id="footer-link-dashboard">
                Customer Registry Dashboard
              </Link>
              <a href="mailto:support@mobilezone.lk" className="hover:text-white transition-colors py-0.5 focus-visible:outline-accent">
                Customer Support Mail
              </a>
              <a href="https://mobilezone.lk/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors py-0.5 focus-visible:outline-accent" aria-label="Sitemap XML (opens in new tab)">
                Sitemap Index XML
              </a>
            </nav>
          </div>

          {/* Column 3: Hours & Support */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono" id="footer-hours-heading">
              Support &amp; Hours
            </h3>
            <div className="text-sm text-slate-400 space-y-2.5">
              <p className="leading-relaxed">
                <span className="font-semibold text-white block">Email:</span>
                <a href="mailto:sales@mobilezone.lk" className="hover:underline text-accent">sales@mobilezone.lk</a>
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-white block font-mono">Mobile Hotlines:</span>
                <a href="tel:+94112345678" className="hover:underline text-white font-mono">+94 11 234 5678</a>
              </p>
              <div className="text-xs space-y-1 border-t border-slate-800 pt-3">
                <p><span className="font-medium text-slate-300">Weekdays:</span> 09:00 AM - 09:00 PM</p>
                <p><span className="font-medium text-slate-300">Weekends:</span> 10:00 AM - 08:00 PM</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-850 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 MobileZone Colombo. All rights reserved.</p>
          <div className="flex gap-6">
            <span role="img" aria-label="Secure Transactions">🔒 SSL Secured Checkout</span>
            <span>GDPR (DSGVO) Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
