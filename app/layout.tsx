import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SchemaOrganization } from '@/components/schema-org'
import { CookieConsent } from '@/components/cookie-consent'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://aquafiersolution.com'),
  title: 'Aquafier - Trusted Water Treatment Solutions',
  description: 'Professional water treatment solutions and services for clean, safe drinking water. Comprehensive water filtration, purification, and treatment systems.',
  keywords: 'water treatment, water solutions, water purification, water filtration, water treatment services, water treatment products, drinking water, water quality',
  authors: [{ name: 'Aquafier', url: 'https://aquafiersolution.com' }],
  creator: 'Aquafier',
  publisher: 'Aquafier',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aquafiersolution.com',
    siteName: 'Aquafier',
    title: 'Aquafier - Trusted Water Treatment Solutions',
    description: 'Professional water treatment solutions and services for clean, safe drinking water.',
    images: [
      {
        url: 'https://aquafiersolution.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Aquafier Water Treatment Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aquafier - Trusted Water Treatment Solutions',
    description: 'Professional water treatment solutions and services.',
    images: ['https://aquafiersolution.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: 'https://aquafiersolution.com',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${inter.className}`}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        <SchemaOrganization />
        {children}
        <CookieConsent />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
