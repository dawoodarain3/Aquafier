import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SchemaFAQ } from '@/components/schema-org'
import { Check } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Water Treatment Products - Aquafier | Filtration & Purification Systems',
  description: 'Explore Aquafier water treatment products including filters, purification systems, and advanced treatment equipment. Professional solutions for clean water.',
  keywords: 'water treatment products, water filters, water purification systems, water filtration equipment, drinking water treatment',
  alternates: { canonical: '/products' },
}

const products = [
  {
    id: 1,
    name: 'Premium Whole House Filter System',
    category: 'Filtration',
    price: 'From $2,499',
    description: 'Complete filtration system for your entire home. Removes sediment, chlorine, and contaminants.',
    features: [
      'Multi-stage filtration',
      'Reduces chlorine taste and odor',
      'Removes sediment and particles',
      'Suitable for homes up to 3000 sqft',
      '10-year warranty',
    ],
  },
  {
    id: 2,
    name: 'Reverse Osmosis Purification System',
    category: 'Purification',
    price: 'From $1,299',
    description: 'Advanced reverse osmosis technology for ultra-pure drinking water. Perfect for kitchens.',
    features: [
      '98% contaminant removal',
      'Compact under-sink design',
      'Easy filter replacement',
      'Produces up to 50 gallons/day',
      '5-year warranty',
    ],
  },
  {
    id: 3,
    name: 'Water Softener System',
    category: 'Treatment',
    price: 'From $1,899',
    description: 'Remove hard water minerals for softer skin and cleaner appliances. Residential and commercial.',
    features: [
      'Reduces calcium and magnesium',
      'Extends appliance lifespan',
      'Improves soap effectiveness',
      'Compact design',
      '7-year warranty',
    ],
  },
  {
    id: 4,
    name: 'UV Water Sterilization System',
    category: 'Purification',
    price: 'From $799',
    description: 'UV technology eliminates bacteria and viruses. Chemical-free water disinfection solution.',
    features: [
      'UV sterilization technology',
      'Kills 99.99% bacteria/viruses',
      'Chemical-free operation',
      'Low maintenance',
      '3-year warranty',
    ],
  },
  {
    id: 5,
    name: 'Carbon Filtration System',
    category: 'Filtration',
    price: 'From $599',
    description: 'Activated carbon filters remove chlorine, odors, and improve water taste throughout your home.',
    features: [
      'Activated carbon technology',
      'Improves taste and odor',
      'Reduces chlorine',
      'Easy maintenance',
      '2-year warranty',
    ],
  },
  {
    id: 6,
    name: 'Commercial Water Treatment System',
    category: 'Commercial',
    price: 'Custom Quote',
    description: 'Heavy-duty systems designed for restaurants, offices, and large facilities. Customizable solutions.',
    features: [
      'High-capacity treatment',
      'Scalable design',
      'Custom configuration',
      'Industrial-grade equipment',
      'Extended warranty',
    ],
  },
]

export default function Products() {
  return (
    <>
      <SchemaFAQ />
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-100 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">Water Treatment Products</h1>
            <p className="text-xl text-slate-600">Professional filtration and purification solutions for every need</p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Our Product Range</h2>
              <p className="text-slate-600 max-w-2xl">
                From whole-house systems to point-of-use filters, we offer comprehensive water treatment solutions backed by expert installation and support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white">
                  <div className="bg-gradient-to-br from-sky-100 to-teal-100 h-48 flex items-center justify-center">
                    <span className="text-5xl opacity-70">💧</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                          {product.category}
                        </span>
                        <h3 className="font-bold text-lg text-slate-900 mt-2">{product.name}</h3>
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm mb-4">{product.description}</p>
                    <p className="font-bold text-teal-600 mb-4">{product.price}</p>
                    <ul className="space-y-2 mb-6">
                      {product.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                          <Check size={16} className="text-teal-600 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="block w-full px-4 py-2 bg-teal-600 text-white rounded-lg text-center font-semibold hover:bg-teal-700 transition-colors"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Benefits */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Benefits of Our Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Superior Water Quality</h3>
                <p className="text-slate-600">
                  Our products remove harmful contaminants, improve taste, and ensure your water meets or exceeds health standards.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Long-Term Savings</h3>
                <p className="text-slate-600">
                  Reduce bottled water purchases and appliance repairs with efficient, durable water treatment systems.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Health & Wellness</h3>
                <p className="text-slate-600">
                  Protect your family from harmful bacteria, viruses, and chemical contaminants in tap water.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Environmental Impact</h3>
                <p className="text-slate-600">
                  Reduce plastic waste and carbon footprint by eliminating the need for bottled water.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Low Maintenance</h3>
                <p className="text-slate-600">
                  Our systems are designed for easy filter replacement and minimal upkeep with our support team.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Expert Support</h3>
                <p className="text-slate-600">
                  Professional installation and 24/7 customer support ensure your system operates at peak performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <details className="border border-slate-200 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-slate-900 flex justify-between items-center">
                  Which product is best for my home?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-slate-600 mt-4">
                  It depends on your water quality concerns. We recommend a free water quality test to determine your specific needs. Contact us for a consultation.
                </p>
              </details>
              <details className="border border-slate-200 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-slate-900 flex justify-between items-center">
                  How often do filters need replacement?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-slate-600 mt-4">
                  Filter replacement depends on usage and water quality. Most filters last 6-12 months. We&apos;ll provide a maintenance schedule with your system.
                </p>
              </details>
              <details className="border border-slate-200 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-slate-900 flex justify-between items-center">
                  Do you offer installation services?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-slate-600 mt-4">
                  Yes, professional installation is included with all product purchases. Our certified technicians ensure proper setup and operation.
                </p>
              </details>
              <details className="border border-slate-200 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-slate-900 flex justify-between items-center">
                  What warranty coverage is included?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-slate-600 mt-4">
                  All products come with manufacturer warranties ranging from 2-10 years, depending on the system. Extended warranty options are also available.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-sky-50 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-slate-900">Ready to Improve Your Water Quality?</h2>
            <p className="text-lg text-slate-600 mb-8">
              Get a free consultation and water quality assessment from our experts
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Request Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
