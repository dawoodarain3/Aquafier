import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SchemaService } from '@/components/schema-org'
import { Wrench, Zap, BarChart3, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Water Treatment Services - Aquafier | Installation, Maintenance & Testing',
  description: 'Professional water treatment services including installation, maintenance, testing, and support. Expert technicians available 24/7.',
  keywords: 'water treatment services, water testing, installation services, maintenance services, water quality testing',
  alternates: { canonical: '/services' },
}

const services = [
  {
    id: 1,
    icon: Wrench,
    name: 'Professional Installation',
    description: 'Expert installation of water treatment systems by certified technicians',
    details: [
      'Free site assessment',
      'Professional installation',
      'System testing and calibration',
      'User training',
      'Same-day or scheduled installation',
    ],
  },
  {
    id: 2,
    icon: Zap,
    name: 'Maintenance & Repair',
    description: 'Regular maintenance and emergency repair services to keep your system running',
    details: [
      'Routine filter replacement',
      'System inspections',
      'Emergency repairs',
      'Preventive maintenance plans',
      '24/7 emergency support',
    ],
  },
  {
    id: 3,
    icon: BarChart3,
    name: 'Water Quality Testing',
    description: 'Comprehensive water analysis to identify contaminants and treatment needs',
    details: [
      'Free initial water test',
      'Lab-certified analysis',
      'Detailed water quality report',
      'Contaminant identification',
      'Treatment recommendations',
    ],
  },
  {
    id: 4,
    icon: Users,
    name: 'Consultation & Support',
    description: 'Expert guidance on choosing the right water treatment solution for your needs',
    details: [
      'Free consultation',
      'Customized solution design',
      'Budget-friendly options',
      'Lifetime technical support',
      'Priority customer service',
    ],
  },
]

export default function Services() {
  return (
    <>
      <SchemaService />
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-100 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">Water Treatment Services</h1>
            <p className="text-xl text-slate-600">Complete solutions from consultation to ongoing maintenance</p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Our Core Services</h2>
              <p className="text-slate-600 max-w-2xl">
                From initial water testing to installation and ongoing maintenance, we provide comprehensive water treatment services tailored to your specific needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service) => {
                const IconComponent = service.icon
                return (
                  <div key={service.id} className="border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="text-teal-600" size={28} />
                    </div>
                    <h3 className="font-bold text-xl text-slate-900 mb-2">{service.name}</h3>
                    <p className="text-slate-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-teal-600 mt-1">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Our Service Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-xl border-2 border-teal-600">
                <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mb-4">
                  1
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Consultation</h3>
                <p className="text-slate-600 text-sm">
                  Free consultation to understand your water quality concerns and needs.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border-2 border-slate-200">
                <div className="w-10 h-10 bg-slate-200 text-slate-900 rounded-full flex items-center justify-center font-bold mb-4">
                  2
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Water Testing</h3>
                <p className="text-slate-600 text-sm">
                  Comprehensive analysis to identify contaminants and treatment needs.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border-2 border-slate-200">
                <div className="w-10 h-10 bg-slate-200 text-slate-900 rounded-full flex items-center justify-center font-bold mb-4">
                  3
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Solution Design</h3>
                <p className="text-slate-600 text-sm">
                  Custom treatment plan with product recommendations and pricing.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border-2 border-slate-200">
                <div className="w-10 h-10 bg-slate-200 text-slate-900 rounded-full flex items-center justify-center font-bold mb-4">
                  4
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Installation & Support</h3>
                <p className="text-slate-600 text-sm">
                  Professional installation followed by ongoing maintenance and support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Maintenance Plans */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Maintenance Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-slate-200 rounded-xl p-8">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Basic Plan</h3>
                <p className="text-teal-600 font-semibold text-lg mb-4">From $99/month</p>
                <ul className="space-y-3 mb-6">
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Quarterly filter replacement
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    System inspection
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Phone support
                  </li>
                </ul>
                <button className="w-full px-4 py-2 border-2 border-teal-600 text-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-colors">
                  Choose Plan
                </button>
              </div>

              <div className="border-2 border-teal-600 rounded-xl p-8 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-2">Professional Plan</h3>
                <p className="text-teal-600 font-semibold text-lg mb-4">From $199/month</p>
                <ul className="space-y-3 mb-6">
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Bi-monthly filter replacement
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Monthly system inspection
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Priority phone & email support
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Annual water testing
                  </li>
                </ul>
                <button className="w-full px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors">
                  Choose Plan
                </button>
              </div>

              <div className="border border-slate-200 rounded-xl p-8">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Premium Plan</h3>
                <p className="text-teal-600 font-semibold text-lg mb-4">From $299/month</p>
                <ul className="space-y-3 mb-6">
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Monthly filter replacement
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Weekly system monitoring
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    24/7 emergency support
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    Quarterly water testing
                  </li>
                  <li className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-teal-600">✓</span>
                    System upgrade discounts
                  </li>
                </ul>
                <button className="w-full px-4 py-2 border-2 border-teal-600 text-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-colors">
                  Choose Plan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Our Services */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Why Choose Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="text-teal-600 text-3xl font-bold flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Certified Technicians</h3>
                  <p className="text-slate-600">
                    All our technicians are certified and trained in the latest water treatment technology.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-teal-600 text-3xl font-bold flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">24/7 Availability</h3>
                  <p className="text-slate-600">
                    Emergency support available anytime you need assistance or repairs.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-teal-600 text-3xl font-bold flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Transparent Pricing</h3>
                  <p className="text-slate-600">
                    No hidden fees. Clear, upfront pricing on all services and maintenance plans.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-teal-600 text-3xl font-bold flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Quality Guarantee</h3>
                  <p className="text-slate-600">
                    100% satisfaction guarantee on all services with warranty coverage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-sky-50 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-slate-900">Schedule Your Free Water Testing Today</h2>
            <p className="text-lg text-slate-600 mb-8">
              Get professional water quality analysis and custom treatment recommendations
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Book Your Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
