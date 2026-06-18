import React from 'react';
import { getCustomerStats } from '@/lib/customers';

export default function CustomerStats() {
  const stats = getCustomerStats();

  const formattedRevenue = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0
  }).format(stats.totalRevenue);

  const formattedAOV = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0
  }).format(stats.averageOrderValue);

  const statItems = [
    {
      label: 'Total Registered Customers',
      value: stats.totalCustomers,
      bg: 'bg-indigo-50 border-indigo-100 text-indigo-700',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      label: 'Active Clients (June 2026)',
      value: stats.activeThisMonth,
      bg: 'bg-emerald-50 border-emerald-100 text-emerald-700',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: 'Aggregate Sales Revenue',
      value: formattedRevenue,
      bg: 'bg-amber-50 border-amber-100 text-amber-700',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: 'Average Order Value (AOV)',
      value: formattedAOV,
      bg: 'bg-sky-50 border-sky-100 text-sky-700',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 text-neutral-900" id="stats-container">
      {statItems.map((stat, idx) => (
        <div 
          key={idx}
          className="bg-white border-2 border-slate-100 rounded-xl p-6 shadow-xs flex items-center justify-between"
          id={`stat-card-${idx}`}
        >
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              {stat.label}
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight block">
              {stat.value}
            </span>
          </div>
          <div className={`p-3 rounded-lg border-2 ${stat.bg}`} aria-hidden="true">
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
