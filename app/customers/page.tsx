import React, { Suspense } from 'react';
import { Metadata } from 'next';
import CustomerStats from '@/components/customers/CustomerStats';
import CustomerSearch from '@/components/customers/CustomerSearch';
import CustomerList from '@/components/customers/CustomerList';
import { searchCustomers } from '@/lib/customers';
import SectionWrapper from '@/components/ui/SectionWrapper';

// Enforce Server-Side Rendering (SSR)
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Customer Directory Hub | MobileZone Colombo',
  description: 'Review retail transactions, customer registries, and invoice settlements for MobileZone Colombo.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    }
  }
};

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
}

export default async function CustomersPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.search || '';
  const pageStr = resolvedParams.page || '1';
  let page = parseInt(pageStr, 10);
  if (isNaN(page) || page < 1) {
    page = 1;
  }

  // Handle transaction records searching
  const filteredCustomers = searchCustomers(query);
  const totalCount = filteredCustomers.length;

  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  
  // Bounds check for current page indices
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedList = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <SectionWrapper id="customers-section" headingId="customers-title" className="bg-slate-50 min-h-screen">
      
      {/* Page Heading Landmark */}
      <div className="border-b border-slate-200 pb-6 mb-8 mt-4">
        <span className="text-xs font-bold text-accent font-mono uppercase tracking-wider block">
          Internal Records Management
        </span>
        <h1 id="customers-title" className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight mt-1 font-sans">
          Customer Registry &amp; Ledger
        </h1>
        <p className="text-slate-500 text-sm sm:text-base mt-2">
          Review authentic verified customer purchases, secure Galle Road shop invoices, and dispatch statistics.
        </p>
      </div>

      {/* Aggregate Overview statistics cards */}
      <CustomerStats />

      {/* Debounced Search Panel */}
      <Suspense fallback={<div className="h-16 bg-slate-100 border border-slate-200 animate-pulse rounded-lg mb-6" />}>
        <CustomerSearch />
      </Suspense>

      {/* Structured paginated table list */}
      <CustomerList 
        list={paginatedList}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        searchQuery={query}
      />

    </SectionWrapper>
  );
}
