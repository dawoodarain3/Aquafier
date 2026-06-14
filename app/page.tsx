import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Reveal } from '@/components/reveal'
import { CountUp } from '@/components/count-up'
import Link from 'next/link'
import Image from 'next/image'
import { Droplets, Shield, Zap, Award, ArrowRight, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Aquafier - Trusted Water Treatment Solutions | Professional Water Purification',
  description: 'Leading provider of water treatment solutions in Lahore. Expert water filtration, purification, and testing services for residential and commercial use.',
  keywords: 'water treatment Lahore, water purification, water filtration, water solutions, water treatment products, water treatment services',
  alternates: { canonical: '/' },
}

const features = [
  { icon: Droplets, title: 'Pure Water Quality', text: 'Advanced multi-stage filtration removes contaminants and improves taste.' },
  { icon: Shield, title: 'Health & Safety', text: 'Certified systems meeting international health and safety standards.' },
  { icon: Zap, title: 'Energy Efficient', text: 'Eco-friendly technology reducing water and energy consumption.' },
  { icon: Award, title: 'Industry Certified', text: 'Award-winning products trusted by professionals across Lahore.' },
]

const stats = [
  { to: 500, suffix: '+', decimals: 0, label: 'Happy Customers' },
  { to: 15, suffix: '+', decimals: 0, label: 'Years Experience' },
  { to: 97.8, suffix: '%', decimals: 1, label: 'Customer Satisfaction' },
  { to: 24, suffix: '/7', decimals: 0, label: 'Customer Support' },
]

export default function Home() {
  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          {/* Decorative elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 -left-20 w-80 h-80 bg-brand-400/20 rounded-full blur-3xl" />
          </div>
          <Image
            src="/logo-icon.png"
            alt=""
            aria-hidden="true"
            width={520}
            height={650}
            className="animate-float-slow pointer-events-none select-none absolute -right-10 top-1/2 -translate-y-1/2 w-[340px] lg:w-[460px] opacity-10"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-700">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-medium text-brand-50 backdrop-blur-sm">
                <Droplets size={16} /> Trusted Water Solution in Lahore
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-balance">
                Clean Water, <span className="text-brand-200">Better Life</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-brand-100/90 leading-relaxed max-w-2xl text-balance">
                Aquafier delivers trusted water treatment solutions with advanced technology.
                Safe, pure water for your family and business across Lahore.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-brand-700 rounded-lg font-semibold shadow-lg shadow-brand-950/20 transition-all hover:bg-brand-50"
                >
                  Get Free Consultation
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-8 py-3.5 border border-white/40 text-white rounded-lg font-semibold transition-colors hover:bg-white/10"
                >
                  View Products
                </Link>
              </div>
            </div>
          </div>

          {/* Wave divider */}
          <svg className="block w-full -mb-px text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Quick Stats Section */}
        <section className="bg-white -mt-0.5 pt-16 md:pt-20 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-brand-100 bg-brand-50/50 px-4 py-6 text-center transition-shadow hover:shadow-md hover:shadow-brand-900/5"
                >
                  <CountUp
                    to={s.to}
                    suffix={s.suffix}
                    decimals={s.decimals}
                    className="block text-3xl md:text-4xl font-extrabold text-brand-700 mb-1"
                  />
                  <p className="text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">Why Aquafier</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Engineered for Pure Water</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                Advanced water treatment technology backed by years of expertise and a commitment to water quality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 100}>
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5">
                    <div className="brand-gradient w-14 h-14 rounded-xl flex items-center justify-center mb-5 shadow-md shadow-brand-600/20 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon className="text-white" size={26} />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Highlight band */}
        <section className="bg-brand-50 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">Complete Solutions</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
                From testing to installation, we handle it all
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Whether you need a whole-house system, reverse osmosis for your kitchen, or commercial-grade
                treatment, our certified team designs, installs, and maintains the right solution for you.
              </p>
              <ul className="mt-6 space-y-3">
                {['Free on-site water quality assessment', 'Professional installation by certified technicians', 'Ongoing maintenance & 24/7 support'].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 size={20} className="text-brand-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/services" className="brand-gradient inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg font-semibold shadow-sm transition-all hover:shadow-md">
                  Explore Services <ArrowRight size={18} />
                </Link>
                <Link href="/products" className="inline-flex items-center px-6 py-3 rounded-lg font-semibold text-brand-700 border border-brand-200 bg-white transition-colors hover:bg-brand-50">
                  Browse Products
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="brand-gradient rounded-3xl p-10 text-white shadow-xl shadow-brand-900/10">
                <Droplets size={40} className="mb-4 opacity-90" />
                <p className="text-2xl font-bold leading-snug">
                  &ldquo;Pure water isn&rsquo;t a luxury. It&rsquo;s the foundation of a healthy home.&rdquo;
                </p>
                <p className="mt-6 text-brand-100">The Aquafier Promise</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="brand-gradient-deep relative overflow-hidden rounded-3xl px-8 py-14 md:px-16 md:py-16 text-center text-white">
              <div className="absolute -top-16 -right-10 w-64 h-64 bg-brand-500/30 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Ready for Pure Water?</h2>
                <p className="text-lg text-brand-100 mb-8 max-w-2xl mx-auto">
                  Join 500+ satisfied customers across Lahore who trust Aquafier for safe, clean drinking water.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-700 rounded-lg font-semibold shadow-lg transition-all hover:bg-brand-50"
                >
                  Get Free Consultation Today <ArrowRight size={18} />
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
