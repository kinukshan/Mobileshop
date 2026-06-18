import { Phone } from '@/types';
import { SITE_URL } from './metadata';

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobilePhoneStore',
    'name': 'MobileZone Colombo',
    'image': `${SITE_URL}/og-image.jpg`,
    'url': SITE_URL,
    'telephone': '+94-11-234-5678',
    'priceRange': 'LKR 65,000 - LKR 385,000',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '123 Galle Road',
      'addressLocality': 'Colombo 3',
      'addressRegion': 'Western Province',
      'postalCode': '00300',
      'addressCountry': 'LK'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '6.9271',
      'longitude': '79.8612'
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '09:00',
        'closes': '21:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday'],
        'opens': '10:00',
        'closes': '20:00'
      }
    ],
    'currenciesAccepted': 'LKR',
    'paymentAccepted': 'Cash, Credit Card, Bank Transfer'
  };
}

export function getPhoneListSchema(phoneList: Phone[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'numberOfItems': phoneList.length,
    'itemListElement': phoneList.map((phone, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': phone.name,
        'image': phone.image,
        'description': `Buy ${phone.brand} ${phone.name} with ${phone.specs.storage} storage, ${phone.specs.ram} RAM, and ${phone.specs.display} display in Colombo, Sri Lanka at MobileZone.`,
        'brand': {
          '@type': 'Brand',
          'name': phone.brand
        },
        'offers': {
          '@type': 'Offer',
          'url': `${SITE_URL}/#products`,
          'priceCurrency': 'LKR',
          'price': phone.price,
          'itemCondition': 'https://schema.org/NewCondition',
          'availability': phone.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          'seller': {
            '@type': 'MobilePhoneStore',
            'name': 'MobileZone Colombo'
          }
        }
      }
    }))
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'url': SITE_URL,
    'name': 'MobileZone Colombo',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': `${SITE_URL}/customers?search={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}
