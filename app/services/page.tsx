import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SchemaService } from '@/components/schema-org'
import { Wrench, Zap, BarChart3, Users, CheckCircle2, ArrowRight, Droplets } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Water Treatment Services - Aquafier | Installation, Maintenance & Testing',
  description: 'Professional water treatment services in Lahore — installation, maintenance, water quality testing, and support. Expert technicians available 24/7.',
  keywords: 'water treatment services Lahore, water testing, installation services, maintenance services, water quality testing',
  alternates: { canonical: '/services' },
}

type Service = {
  id: number
  icon: LucideIcon
  name: string
  description: string
  details: string[]
}

const services: Service[] = [
  {
    id: 1,
    icon: Wrench,
    name: 'Professional Installation',
    description: 'Expert installation of water treatment systems by certified technicians.',
    details: ['Free site assessment', 'Professional installation', 'System testing and calibration', 'User training', 'Same-day or scheduled installation'],
  },
  {
    id: 2,
    icon: Zap,
    name: 'Maintenance & Repair',
    description: 'Regular maintenance and emergency repair services to keep your system running.',
    details: ['Routine filter replacement', 'System inspections', 'Emergency repairs', 'Preventive maintenance plans', '24/7 emergency support'],
  },
  {
    id: 3,
    icon: BarChart3,
    name: 'Water Quality Testing',
    description: 'Comprehensive water analysis to identify contaminants and treatment needs.',
    details: ['Free initial water test', 'Lab-certified analysis', 'Detailed water quality report', 'Contaminant identification', 'Treatment recommendations'],
  },
  {
    id: 4,
    icon: Users,
    name: 'Consultation & Support',
    description: 'Expert guidance on choosing the right water treatment solution for your needs.',
    details: ['Free consultation', 'Customized solution design', 'Budget-friendly options', 'Lifetime technical support', 'Priority customer service'],
  },
]

const steps = [
  { n: '1', title: 'Consultation', text: 'Free consultation to understand your water quality concerns and needs.' },
  { n: '2', title: 'Water Testing', text: 'Comprehensive analysis to identify contaminants and treatment needs.' },
  { n: '3', title: 'Solution Design', text: 'Custom treatment plan with product recommendations and pricing.' },
  { n: '4', title: 'Installation & Support', text: 'Professional installation followed by ongoing maintenance and support.' },
]

const plans = [
  {
    name: 'Basic Plan',
    price: 'From $99',
    period: '/month',
    featured: false,
    features: ['Quarterly filter replacement', 'System inspection', 'Phone support'],
  },
  {
    name: 'Professional Plan',
    price: 'From $199',
    period: '/month',
    featured: true,
    features: ['Bi-monthly filter replacement', 'Monthly system inspection', 'Priority phone & email support', 'Annual water testing'],
  },
  {
    name: 'Premium Plan',
    price: 'From $299',
    period: '/month',
    featured: false,
    features: ['Monthly filter replacement', 'Weekly system monitoring', '24/7 emergency support', 'Quarterly water testing', 'System upgrade discounts'],
  },
]

const reasons = [
  { title: 'Certified Technicians', text: 'All our technicians are certified and trained in the latest water treatment technology.' },
  { title: '24/7 Availability', text: 'Emergency support available anytime you need assistance or repairs.' },
  { title: 'Transparent Pricing', text: 'No hidden fees. Clear, upfront pricing on all services and maintenance plans.' },
  { title: 'Quality Guarantee', text: '100% satisfaction guarantee on all services with warranty coverage.' },
]

export default function Services() {
  return (
    <>
      <SchemaService />
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-medium text-brand-50">
              <Droplets size={16} /> End-to-End Service
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">Water Treatment Services</h1>
            <p className="mt-4 text-xl text-brand-100/90 max-w-2xl">
              Complete solutions from consultation to ongoing maintenance — delivered by certified experts across Lahore.
            </p>
          </div>
          <svg className="block w-full text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">What We Offer</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Our Core Services</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                From initial testing to installation and ongoing maintenance, we provide comprehensive water treatment services tailored to you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <article
                    key={service.id}
                    className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-2xl hover:shadow-brand-900/10 sm:flex-row sm:gap-6"
                  >
                    <div className="brand-gradient mb-5 sm:mb-0 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl shadow-md shadow-brand-600/20">
                      <Icon className="text-white" size={30} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{service.name}</h3>
                      <p className="mt-2 text-slate-600">{service.description}</p>
                      <ul className="mt-4 grid gap-2.5">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 size={18} className="text-brand-500 flex-shrink-0 mt-0.5" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="bg-brand-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">How It Works</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Our Service Process</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {steps.map((step) => (
                <div key={step.n} className="relative rounded-2xl bg-white p-7 border border-brand-100">
                  <div className="brand-gradient flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white shadow-md shadow-brand-600/20">
                    {step.n}
                  </div>
                  <h3 className="mt-5 font-bold text-lg text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Maintenance Plans */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">Stay Protected</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Maintenance Plans</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={
                    plan.featured
                      ? 'relative rounded-3xl p-8 brand-gradient-deep text-white shadow-2xl shadow-brand-900/20 md:-mt-4 md:pb-12'
                      : 'relative rounded-3xl p-8 bg-white border border-slate-200'
                  }
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-sea px-4 py-1 text-xs font-semibold text-white shadow">
                      Most Popular
                    </span>
                  )}
                  <h3 className={`font-bold text-xl ${plan.featured ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
                  <p className="mt-3 flex items-baseline gap-1">
                    <span className={`text-3xl font-extrabold ${plan.featured ? 'text-white' : 'text-brand-600'}`}>{plan.price}</span>
                    <span className={plan.featured ? 'text-brand-100' : 'text-slate-500'}>{plan.period}</span>
                  </p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.featured ? 'text-brand-50' : 'text-slate-700'}`}>
                        <CheckCircle2 size={18} className={`flex-shrink-0 mt-0.5 ${plan.featured ? 'text-brand-200' : 'text-brand-500'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={
                      plan.featured
                        ? 'mt-8 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50'
                        : 'mt-8 block rounded-xl border border-brand-200 px-4 py-3 text-center text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50'
                    }
                  >
                    Choose Plan
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Our Services */}
        <section className="bg-brand-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Why Choose Our Services</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4 rounded-2xl bg-white p-6 border border-brand-100">
                  <CheckCircle2 className="text-brand-600 flex-shrink-0 mt-0.5" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">{r.title}</h3>
                    <p className="text-slate-600">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="brand-gradient-deep relative overflow-hidden rounded-3xl px-8 py-14 md:px-16 text-center text-white">
              <div className="absolute -top-16 -right-10 w-64 h-64 bg-brand-500/30 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Schedule Your Free Water Testing Today</h2>
                <p className="text-lg text-brand-100 mb-8 max-w-2xl mx-auto">
                  Get professional water quality analysis and custom treatment recommendations.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-700 rounded-lg font-semibold shadow-lg transition-all hover:bg-brand-50">
                  Book Your Consultation <ArrowRight size={18} />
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
