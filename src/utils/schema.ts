import { brisbane, site, url } from '@/data/site';

export function localBusinessSchema(path = '/') {
  return {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${url(path)}#localbusiness`,
    name: site.name,
    url: url(path),
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/images/property-accountants-brisbane-hero.webp`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postcode,
      addressCountry: site.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude
    },
    areaServed: {
      '@type': 'City',
      name: `${brisbane.name}, ${brisbane.state}`
    },
    sameAs: ['https://infinity22.co/']
  };
}

export function serviceSchema(service: { name: string; meta: string; keyword: string; audience: string }, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url(path)}#service`,
    name: service.name,
    alternateName: service.keyword,
    description: service.meta,
    provider: {
      '@id': `${url(path)}#localbusiness`
    },
    areaServed: `${brisbane.name}, ${brisbane.state}, Australia`,
    audience: {
      '@type': 'Audience',
      audienceType: service.audience
    },
    serviceType: service.name,
    url: url(path)
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: url(item.path)
    }))
  };
}
