/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { StorageService } from '../lib/storage';

export default function SEOManager() {
  const seo = StorageService.getSEO();
  const settings = StorageService.getSettings();

  useEffect(() => {
    // Dynamic Title & Meta injection (for dev browser view and SEO rendering)
    document.title = seo.metaTitle || `${settings.name} | Every Bite Brings Bliss`;
    
    // Manage Description meta
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', seo.metaDescription);

    // Manage Keywords meta
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', seo.keywords);
  }, [seo, settings]);

  // Schema.org Local Business & Restaurant Schema
  const restaurantSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    'name': settings.name,
    'image': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200',
    '@id': window.location.href,
    'url': window.location.href,
    'telephone': settings.phone,
    'priceRange': '$$',
    'servesCuisine': 'Pizza, Burgers, Steaks, Pasta, BBQ, Chinese, Desserts, Speciality Coffee',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Adjacent to KIPS College',
      'addressLocality': 'Minchinabad',
      'addressRegion': 'Punjab',
      'postalCode': '62230',
      'addressCountry': 'PK'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '30.1634',
      'longitude': '73.5678'
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      'opens': '10:00',
      'closes': '24:00'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.3',
      'reviewCount': '284'
    },
    'menu': `${window.location.href}#menu`
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': window.location.origin
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Menu',
        'item': `${window.location.origin}/#menu`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': 'Reservations',
        'item': `${window.location.origin}/#reservations`
      }
    ]
  };

  // FAQ Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Where is Cafe Bliss located?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Cafe Bliss is located adjacent to KIPS College in Minchinabad, Punjab, Pakistan.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What are the opening hours of Cafe Bliss?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'We are open daily from 10:00 AM to 12:00 AM (Midnight).'
        }
      },
      {
        '@type': 'Question',
        'name': 'What types of food does Cafe Bliss serve?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'We serve a wide variety of cuisines including premium coffee, artisan wood-fired style pizzas, gourmet burgers, sizzling stakes, pasta, BBQ, Chinese, custom mocktails, and decadent desserts.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How can I book a table reservation at Cafe Bliss?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'You can book a table directly on our website using our instant online Reservation System or call us at +92 313 7376793.'
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(restaurantSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
    </>
  );
}
