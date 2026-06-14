import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CountUp } from '@/components/count-up'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Target, Eye, ArrowRight, Droplets } from 'lucide-react'

export const metadata = {
  title: 'About Aquafier - Water Treatment Expert | 15+ Years Experience',
  description: 'Learn about Aquafier, a trusted water treatment company in Lahore with 15+ years of expertise providing pure water solutions for homes and businesses.',
  keywords: 'about Aquafier, water treatment company Lahore, water purification expert, trusted water solutions',
  alternates: { canonical: '/about' },
}

const values = [
  { title: 'Quality First', text: 'We prioritize quality in every aspect of our work, from product selection to installation and maintenance.' },
  { title: 'Customer Focus', text: 'Your satisfaction is our success. We provide personalized solutions and 24/7 support for every customer.' },
  { title: 'Innovation', text: 'We continuously invest in research and development to bring the latest water treatment technology.' },
  { title: 'Sustainability', text: 'We are committed to environmental responsibility and eco-friendly water treatment solutions.' },
  { title: 'Integrity', text: 'We conduct our business with honesty, transparency, and accountability to all stakeholders.' },
  { title: 'Expertise', text: 'Our team of certified professionals brings extensive knowledge and experience in water treatment.' },
]

const reasons = [
  { n: '01', title: 'Proven Track Record', text: '15+ years of reliable service with consistent customer satisfaction.' },
  { n: '02', title: 'Advanced Technology', text: 'State-of-the-art water treatment systems and equipment.' },
  { n: '03', title: 'Expert Team', text: 'Certified professionals with extensive water treatment expertise.' },
  { n: '04', title: 'Comprehensive Solutions', text: 'Custom solutions for residential and commercial water needs.' },
  { n: '05', title: 'Competitive Pricing', text: 'Best value for quality water treatment services.' },
  { n: '06', title: '24/7 Support', text: 'Always available when you need assistance or maintenance.' },
]

export default function About() {
  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-medium text-brand-50">
              <Droplets size={16} /> About Our Company
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">About Aquafier</h1>
            <p className="mt-4 text-xl text-brand-100/90 max-w-2xl">
              Dedicated to providing clean, safe water solutions to homes and businesses across Lahore since 2009.
            </p>
          </div>
          <svg className="block w-full -mb-px text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Company Brief */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">Who We Are</span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Our Story</h2>
                <p className="mt-5 text-slate-600 leading-relaxed">
                  Aquafier was founded with a simple mission: to provide access to clean, pure water for everyone.
                  With over 15 years of experience in the water treatment industry, we have become a trusted name
                  in water purification and filtration across Lahore.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Our team of experts combines cutting-edge technology with proven methodologies to deliver water
                  treatment solutions that exceed industry standards. We are committed to innovation, quality, and
                  customer satisfaction.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Today, we serve over 500 satisfied customers across residential and commercial sectors, providing
                  custom water treatment solutions tailored to specific needs.
                </p>
                <Link href="/contact" className="brand-gradient mt-8 inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg font-semibold shadow-sm transition-all hover:shadow-md">
                  Work With Us <ArrowRight size={18} />
                </Link>
              </div>

              <div className="relative">
                <div className="brand-gradient rounded-3xl p-10 text-white shadow-xl shadow-brand-900/10">
                  <Image src="/logo-icon.png" alt="Aquafier" width={90} height={112} className="mb-6 w-20 brightness-0 invert opacity-90" />
                  <CountUp to={15} suffix="+" className="block text-5xl font-extrabold" />
                  <p className="mt-1 text-xl text-brand-100">Years of Excellence</p>
                  <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-8">
                    <div>
                      <CountUp to={500} suffix="+" className="block text-3xl font-bold" />
                      <p className="text-sm text-brand-100">Happy Customers</p>
                    </div>
                    <div>
                      <CountUp to={97.8} decimals={1} suffix="%" className="block text-3xl font-bold" />
                      <p className="text-sm text-brand-100">Satisfaction</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-brand-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-3xl bg-white p-8 md:p-10 border border-brand-100">
                <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-2xl shadow-md shadow-brand-600/20">
                  <Target className="text-white" size={28} />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">Our Mission</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  To deliver superior water treatment solutions that ensure pure, safe, and healthy water for families
                  and businesses. We are dedicated to protecting public health through innovative purification
                  technology and exceptional service.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-8 md:p-10 border border-brand-100">
                <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-2xl shadow-md shadow-brand-600/20">
                  <Eye className="text-white" size={28} />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">Our Vision</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  To be the most trusted water treatment company, recognized for reliability, innovation, and
                  commitment to environmental sustainability. We aim to make clean water accessible to every community
                  we serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">What Drives Us</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Our Core Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5">
                  <div className="w-11 h-11 rounded-lg bg-brand-100 flex items-center justify-center mb-4">
                    <CheckCircle2 className="text-brand-600" size={22} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{v.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-brand-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Why Customers Choose Aquafier</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reasons.map((r) => (
                <div key={r.n} className="flex gap-4 rounded-2xl bg-white p-7 border border-brand-100">
                  <div className="text-3xl font-extrabold text-brand-200 flex-shrink-0">{r.n}</div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">{r.title}</h3>
                    <p className="text-slate-600 text-sm">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
