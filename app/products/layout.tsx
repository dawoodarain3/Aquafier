import type { Metadata } from 'next'
import { SchemaFAQ } from '@/components/schema-org'

export const metadata: Metadata = {
  title: 'Water Treatment Products - Aquafier | Filtration & Purification Systems',
  description:
    'Explore Aquafier water treatment products including filters, purification systems, RO, UV, and softeners. Professional solutions for clean water in Lahore.',
  keywords:
    'water treatment products, water filters, water purification systems, RO system Lahore, UV water purifier, water softener',
  alternates: { canonical: '/products' },
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaFAQ />
      {children}
    </>
  )
}
