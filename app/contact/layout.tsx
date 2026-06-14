import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Aquafier - Water Treatment Experts | Free Consultation',
  description: 'Get in touch with Aquafier for water treatment solutions. Request a free consultation, water quality test, or quote. Call +92-339-2004842 or email us.',
  keywords: 'contact Aquafier, water treatment consultation, water treatment quote, water testing Lahore, water treatment company contact',
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
