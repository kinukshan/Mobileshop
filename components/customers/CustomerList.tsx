import React from 'react';
import Link from 'next/link';
import { Customer } from '@/types';
import Badge from '../ui/Badge';

interface CustomerListProps {
  list: Customer[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  searchQuery: string;
}

export default function CustomerList({
  list,
  totalCount,
  currentPage,
  totalPages,
  searchQuery
}: CustomerListProps) {
  
  const formattedLKR = (amount: number) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const statusBadgeVariant = (status: Customer['status']) => {
    switch (status) {
      case 'Delivered':
        return 'success';
      case 'Pending':
        return 'warning';
      case 'Processing':
        return 'info';
    }
  };

  const getPageUrl = (page: number) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    params.set('page', page.toString());
    return `/customers?${params.toString()}`;
  };

  return (
    <div className="bg-white border-2 border-slate-100 rounded-xl overflow-hidden shadow-xs" id="customer-list-module">
      
      {/* Search results count (Polite ARIA live feedback) */}
      <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <h3 className="text-sm font-bold text-slate-800 font-sans">
          Customer Listings ({totalCount} records found)
        </h3>
        <span aria-live="polite" className="text-xs text-slate-400 font-mono font-bold">
          Page {currentPage} of {totalPages || 1}
        </span>
      </div>

      {list.length === 0 ? (
        <div className="px-6 py-12 text-center" id="empty-state">
          <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-slate-500 font-sans font-medium">No matching customer registrations identified.</p>
          <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <>
          {/* Responsive Table Wrapper */}
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse block md:table">
              <caption className="sr-only">List of transactions and mobile purchases by Sri Lankan customers</caption>
              
              <thead className="hidden md:table-header-group bg-slate-50 border-b border-slate-250">
                <tr className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">
                  <th scope="col" className="px-6 py-4">Customer Name</th>
                  <th scope="col" className="px-6 py-4">Contact Info</th>
                  <th scope="col" className="px-6 py-4">Purchase Date</th>
                  <th scope="col" className="px-6 py-4">Phone Purchased</th>
                  <th scope="col" className="px-6 py-4">District</th>
                  <th scope="col" className="px-6 py-4 text-right">LKR Amount</th>
                  <th scope="col" className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>

              <tbody className="block md:table-row-group divide-y divide-slate-100">
                {list.map((customer) => (
                  <tr 
                    key={customer.id} 
                    className="hover:bg-slate-50/70 border-b border-slate-100 block md:table-row md:border-b-0"
                    id={`customer-row-${customer.id}`}
                  >
                    
                    {/* Name */}
                    <td className="px-6 py-4 block md:table-cell" id={`cell-name-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1">Customer</span>
                      <div className="font-semibold text-slate-900 text-sm sm:text-base">{customer.name}</div>
                    </td>

                    {/* Contact */}
                    <td className="px-6 py-3 block md:table-cell" id={`cell-contact-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1">Contact Info</span>
                      <div className="text-xs text-slate-600 flex flex-col font-sans space-y-0.5">
                        <span className="font-semibold font-mono">{customer.phone}</span>
                        <span>{customer.email}</span>
                      </div>
                    </td>

                    {/* Purchase Date */}
                    <td className="px-6 py-3 block md:table-cell" id={`cell-date-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1">Purchase Date</span>
                      <span className="text-xs text-slate-500 font-mono font-bold leading-none">{customer.purchaseDate}</span>
                    </td>

                    {/* Model */}
                    <td className="px-6 py-3 block md:table-cell" id={`cell-model-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1 font-sans">Smartphone</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-primary font-bold bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-sm">
                        {customer.phoneModel}
                      </span>
                    </td>

                    {/* District */}
                    <td className="px-6 py-3 block md:table-cell" id={`cell-district-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1 font-sans">District</span>
                      <span className="text-xs font-semibold text-slate-600 font-sans">{customer.district}</span>
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-3 block md:table-cell md:text-right" id={`cell-amount-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1">LKR Amount</span>
                      <span className="text-sm font-extrabold text-slate-900 font-mono tracking-tight">{formattedLKR(customer.amount)}</span>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4 block md:table-cell md:text-center" id={`cell-status-${customer.id}`}>
                      <span className="md:hidden text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider block mb-1">Invoice Status</span>
                      <Badge variant={statusBadgeVariant(customer.status)} ariaLabel={`Transaction status: ${customer.status}`}>
                        {customer.status}
                      </Badge>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Navigation */}
          {totalPages > 1 && (
            <nav 
              aria-label="Pagination Navigation" 
              className="px-6 py-4.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/30"
            >
              <div className="text-xs font-semibold text-slate-500 font-sans">
                Showing {list.length} of {totalCount} Customer Records
              </div>
              <div className="flex items-center gap-1.5">
                
                {/* Previous Page Link Button */}
                {currentPage > 1 ? (
                  <Link 
                    href={getPageUrl(currentPage - 1)}
                    className="inline-flex items-center justify-center h-9 px-3.5 border-2 border-slate-200 hover:border-primary text-slate-700 font-semibold rounded-md text-xs transition-colors"
                    aria-label="Go to previous page"
                  >
                    Previous
                  </Link>
                ) : (
                  <span className="inline-flex items-center justify-center h-9 px-3.5 border border-slate-200 text-slate-300 font-semibold rounded-md text-xs cursor-not-allowed">
                    Previous
                  </span>
                )}

                {/* Page Index Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((el) => {
                  const isActive = el === currentPage;
                  return (
                    <Link
                      key={el}
                      href={getPageUrl(el)}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`Go to page ${el}`}
                      className={`inline-flex items-center justify-center w-9 h-9 border-2 font-bold rounded-md text-xs transition-colors ${
                        isActive 
                          ? 'border-primary bg-primary text-white' 
                          : 'border-slate-200 text-slate-700 hover:border-primary'
                      }`}
                    >
                      {el}
                    </Link>
                  );
                })}

                {/* Next Page Link Button */}
                {currentPage < totalPages ? (
                  <Link 
                    href={getPageUrl(currentPage + 1)}
                    className="inline-flex items-center justify-center h-9 px-3.5 border-2 border-slate-200 hover:border-primary text-slate-700 font-semibold rounded-md text-xs transition-colors"
                    aria-label="Go to next page"
                  >
                    Next
                  </Link>
                ) : (
                  <span className="inline-flex items-center justify-center h-9 px-3.5 border border-slate-200 text-slate-300 font-semibold rounded-md text-xs cursor-not-allowed">
                    Next
                  </span>
                )}

              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
