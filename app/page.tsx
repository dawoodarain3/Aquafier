import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Droplets, Shield, Zap, Award } from 'lucide-react'

export const metadata = {
  title: 'Aquafier - Trusted Water Treatment Solutions | Professional Water Purification',
  description: 'Leading provider of water treatment solutions. Expert water filtration, purification, and testing services for residential and commercial use.',
  keywords: 'water treatment, water purification, water filtration, water solutions, water treatment products, water treatment services',
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 to-white">
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <div className="absolute -top-20 -left-10 w-72 h-72 bg-sky-100 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-teal-100 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 text-teal-700 px-4 py-1.5 text-sm font-medium mb-6">
                <Droplets size={16} /> Trusted Water Solution
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance text-slate-900">
                Clean Water, <span className="text-teal-600">Better Life</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed text-balance">
                Aquafier provides trusted water treatment solutions with advanced technology. Safe, pure water for your family and business. Expert service since day one.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors text-center shadow-sm"
                >
                  Get Free Consultation
                </Link>
                <Link
                  href="/products"
                  className="px-8 py-3.5 border border-slate-300 text-slate-700 bg-white rounded-lg font-semibold hover:border-teal-500 hover:text-teal-600 transition-colors text-center"
                >
                  View Products
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Section */}
        <section className="bg-white border-y border-slate-100 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <h3 className="text-4xl font-bold text-teal-600 mb-2">500+</h3>
                <p className="text-slate-500">Happy Customers</p>
              </div>
              <div className="text-center">
                <h3 className="text-4xl font-bold text-teal-600 mb-2">15+</h3>
                <p className="text-slate-500">Years Experience</p>
              </div>
              <div className="text-center">
                <h3 className="text-4xl font-bold text-teal-600 mb-2">99.9%</h3>
                <p className="text-slate-500">Customer Satisfaction</p>
              </div>
              <div className="text-center">
                <h3 className="text-4xl font-bold text-teal-600 mb-2">24/7</h3>
                <p className="text-slate-500">Customer Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Why Choose Aquafier</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Advanced water treatment technology backed by years of expertise and commitment to water quality
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Droplets, title: 'Pure Water Quality', text: 'Advanced multi-stage filtration removes contaminants and improves taste' },
                { icon: Shield, title: 'Health & Safety', text: 'Certified systems meeting international health and safety standards' },
                { icon: Zap, title: 'Energy Efficient', text: 'Eco-friendly technology reducing water and energy consumption' },
                { icon: Award, title: 'Industry Certified', text: 'Award-winning products trusted by professionals' },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="p-7 border border-slate-200 rounded-xl bg-white hover:border-teal-300 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-teal-600" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-sky-50 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance text-slate-900">Ready for Pure Water?</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join 500+ satisfied customers who trust Aquafier for safe, clean drinking water
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3.5 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-sm"
            >
              Get Free Consultation Today
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
