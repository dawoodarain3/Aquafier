export function SchemaOrganization() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://aquafiersolution.com',
    name: 'Aquafier',
    image: 'https://aquafiersolution.com/og-image.png',
    logo: 'https://aquafiersolution.com/logo-full.png',
    description: 'Professional water treatment, purification, and filtration solutions and services for homes and businesses in Lahore and across Pakistan.',
    url: 'https://aquafiersolution.com',
    telephone: '+92-339-2004842',
    email: 'aquafiersolution@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Multan Road',
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    areaServed: 'PK',
    priceRange: '$$',
    sameAs: [
      'https://www.facebook.com/aquafier',
      'https://www.linkedin.com/company/aquafier',
    ],
    knowsAbout: [
      'Water Treatment',
      'Water Purification',
      'Water Filtration',
      'Water Testing',
      'Reverse Osmosis',
      'Water Softening',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '500',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function SchemaService() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Water Treatment Services - Aquafier',
    description: 'Professional water treatment services including installation, maintenance, and testing',
    serviceType: 'Water Treatment',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Aquafier',
      url: 'https://aquafiersolution.com',
    },
    areaServed: 'Pakistan',
    availableLanguage: ['en', 'ur'],
    serviceOutput: 'Clean, Safe Drinking Water',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function SchemaFAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is water treatment?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Water treatment is the process of removing contaminants from water to make it safe for drinking and other uses.',
        },
      },
      {
        '@type': 'Question',
        name: 'How often should water filters be replaced?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most water filters need replacement every 6-12 months depending on usage and water quality.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you offer emergency water treatment services?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we offer 24/7 emergency water treatment and repair services. Call +92-339-2004842.',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
