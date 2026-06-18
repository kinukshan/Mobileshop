import React from 'react';
import { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import BrandsSection from '@/components/home/BrandsSection';
import FeaturedPhones from '@/components/home/FeaturedPhones';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import { getLocalBusinessSchema, getPhoneListSchema, getWebSiteSchema } from '@/lib/structured-data';
import { phones } from '@/lib/phones';
import { getBaseMetadata } from '@/lib/metadata';

// Enforce Static Site Generation (SSG)
export const dynamic = 'force-static';
export const revalidate = false;

// Generate perfect metadata for search indexing
export const metadata: Metadata = getBaseMetadata(
  'Colombo Main Showroom',
  'Shop direct original smartphones in Colombo, Sri Lanka. Standard iPhone series, Samsung flagships, Redmi, OPPO with warranty. Visit us today.'
);

export default function HomePage() {
  const localBusinessJson = getLocalBusinessSchema();
  const phoneListJson = getPhoneListSchema(phones);
  const webSiteJson = getWebSiteSchema();

  return (
    <>
      {/* Search Engine Schema Scripts */}
      <script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJson) }}
      />
      <script
        id="phone-list-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(phoneListJson) }}
      />
      <script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJson) }}
      />

      {/* Semantic Sections */}
      <HeroSection />
      <BrandsSection />
      <FeaturedPhones />
      <WhyChooseUs />
      <TestimonialsSection />
    </>
  );
}
