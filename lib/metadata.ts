import { Metadata } from 'next';

export const SITE_URL = 'https://mobilezone.lk';

export function getBaseMetadata(pageTitle: string, description: string, path: string = ''): Metadata {
  const url = `${SITE_URL}${path}`;
  const absoluteTitle = `${pageTitle} | MobileZone Colombo`;

  return {
    title: absoluteTitle,
    description: description,
    keywords: [
      'mobile phones colombo',
      'smartphones sri lanka',
      'iPhone sri lanka',
      'Samsung colombo',
      'buy phone colombo',
      'authorized mobile shop colombo',
      'mobile zone colombo'
    ].join(', '),
    openGraph: {
      title: absoluteTitle,
      description: description,
      url: url,
      siteName: 'MobileZone Colombo',
      locale: 'en_LK',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'MobileZone Colombo - Premium Mobile Retailer Sri Lanka'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: absoluteTitle,
      description: description,
      creator: '@MobileZoneLK'
    },
    alternates: {
      canonical: url
    },
    robots: {
      index: path !== '/customers', // No index on customer private page
      follow: path !== '/customers',
      googleBot: {
        index: path !== '/customers',
        follow: path !== '/customers'
      }
    }
  };
}
