import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SchemaFAQ } from '@/components/schema-org'
import { CheckCircle2, Home, Droplets, Waves, Sun, Filter, Building2, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Water Treatment Products - Aquafier | Filtration & Purification Systems',
  description: 'Explore Aquafier water treatment products including filters, purification systems, RO, UV, and softeners. Professional solutions for clean water in Lahore.',
  keywords: 'water treatment products, water filters, water purification systems, RO system Lahore, UV water purifier, water softener',
  alternates: { canonical: '/products' },
}

type Product = {
  id: number
  name: string
  category: string
  price: string
  icon: LucideIcon
  description: string
  features: string[]
}

const products: Product[] = [
  {
    id: 1,
    name: 'Premium Whole House Filter System',
    category: 'Filtration',
    price: 'From $2,499',
    icon: Home,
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
    icon: Droplets,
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
    icon: Waves,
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
    icon: Sun,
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
    icon: Filter,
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
    icon: Building2,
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

const benefits = [
  { title: 'Superior Water Quality', text: 'Remove harmful contaminants, improve taste, and meet or exceed health standards.' },
  { title: 'Long-Term Savings', text: 'Reduce bottled water purchases and appliance repairs with efficient, durable systems.' },
  { title: 'Health & Wellness', text: 'Protect your family from harmful bacteria, viruses, and chemical contaminants.' },
  { title: 'Environmental Impact', text: 'Cut plastic waste and your carbon footprint by ending reliance on bottled water.' },
  { title: 'Low Maintenance', text: 'Designed for easy filter replacement and minimal upkeep with our support team.' },
  { title: 'Expert Support', text: 'Professional installation and 24/7 customer support keep systems at peak performance.' },
]

const faqs = [
  { q: 'Which product is best for my home?', a: 'It depends on your water quality concerns. We recommend a free water quality test to determine your specific needs. Contact us for a consultation.' },
  { q: 'How often do filters need replacement?', a: 'Filter replacement depends on usage and water quality. Most filters last 6-12 months. We provide a maintenance schedule with your system.' },
  { q: 'Do you offer installation services?', a: 'Yes, professional installation is included with all product purchases. Our certified technicians ensure proper setup and operation.' },
  { q: 'What warranty coverage is included?', a: 'All products come with manufacturer warranties ranging from 2-10 years, depending on the system. Extended warranty options are also available.' },
]

export default function Products() {
  return (
    <>
      <SchemaFAQ />
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-medium text-brand-50">
              <Droplets size={16} /> Our Product Range
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">Water Treatment Products</h1>
            <p className="mt-4 text-xl text-brand-100/90 max-w-2xl">
              Professional filtration and purification solutions for every need — from whole-house systems to point-of-use filters.
            </p>
          </div>
          <svg className="block w-full text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map((product) => {
                const Icon = product.icon
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col rounded-3xl border border-slate-200 bg-white overflow-hidden transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-900/10"
                  >
                    {/* Card header banner */}
                    <div className="relative brand-gradient h-40 flex items-center justify-center overflow-hidden">
                      <div className="absolute -bottom-10 -right-8 w-40 h-40 bg-white/10 rounded-full" />
                      <div className="absolute -top-12 -left-6 w-32 h-32 bg-white/10 rounded-full" />
                      <Icon size={60} className="relative text-white drop-shadow-md" strokeWidth={1.5} />
                      <span className="absolute top-4 left-4 rounded-full bg-white/15 ring-1 ring-white/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {product.category}
                      </span>
                    </div>

                    {/* Card body */}
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="text-xl font-bold text-slate-900 leading-snug">{product.name}</h3>
                      <p className="mt-2 text-2xl font-extrabold text-brand-600">{product.price}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{product.description}</p>

                      <ul className="mt-5 space-y-2.5 flex-1">
                        {product.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 size={18} className="text-brand-500 flex-shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/contact"
                        className="brand-gradient group/btn mt-7 inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md"
                      >
                        Request Quote
                        <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Product Benefits */}
        <section className="bg-brand-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">The Aquafier Difference</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Benefits of Our Products</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="rounded-2xl bg-white p-7 border border-brand-100 transition-shadow hover:shadow-lg hover:shadow-brand-900/5">
                  <div className="w-11 h-11 rounded-lg bg-brand-100 flex items-center justify-center mb-4">
                    <CheckCircle2 size={22} className="text-brand-600" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group rounded-xl border border-slate-200 bg-white p-6 [&_summary]:cursor-pointer open:border-brand-200 open:shadow-sm">
                  <summary className="flex items-center justify-between font-semibold text-slate-900 list-none">
                    {faq.q}
                    <span className="ml-4 text-brand-500 transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <p className="mt-4 text-slate-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="brand-gradient-deep relative overflow-hidden rounded-3xl px-8 py-14 md:px-16 text-center text-white">
              <div className="absolute -top-16 -right-10 w-64 h-64 bg-brand-500/30 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Improve Your Water Quality?</h2>
                <p className="text-lg text-brand-100 mb-8 max-w-2xl mx-auto">
                  Get a free consultation and water quality assessment from our experts in Lahore.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-700 rounded-lg font-semibold shadow-lg transition-all hover:bg-brand-50">
                  Request Consultation <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
