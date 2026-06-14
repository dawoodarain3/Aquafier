'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle, Droplets } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      _subject: 'New enquiry from Aquafier website',
      _template: 'table',
      _captcha: 'false',
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/aquafiersolution@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
        setTimeout(() => setStatus('idle'), 6000)
      } else {
        setStatus('error')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200'

  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-medium text-brand-50">
              <Droplets size={16} /> We&rsquo;re Here to Help
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">Get in Touch with Aquafier</h1>
            <p className="mt-4 text-xl text-brand-100/90 max-w-2xl">
              Our water treatment experts are ready to help you find the perfect solution — serving customers all over Lahore.
            </p>
          </div>
          <svg className="block w-full text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5">
                <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-xl shadow-md shadow-brand-600/20">
                  <Mail className="text-white" size={26} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">Email</h3>
                <p className="mt-1 text-sm text-slate-500">Send us your query anytime</p>
                <a href="mailto:aquafiersolution@gmail.com" className="mt-3 inline-block font-semibold text-brand-600 hover:text-brand-700">
                  aquafiersolution@gmail.com
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5">
                <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-xl shadow-md shadow-brand-600/20">
                  <Phone className="text-white" size={26} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">Phone</h3>
                <p className="mt-1 text-sm text-slate-500">Call us for immediate assistance</p>
                <a href="tel:+923392004842" className="mt-3 inline-block font-semibold text-brand-600 hover:text-brand-700">
                  +92-339-2004842
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5">
                <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-xl shadow-md shadow-brand-600/20">
                  <MapPin className="text-white" size={26} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">Service Area</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Multan Road, Lahore<br />
                  Serving all over Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="pb-16 md:pb-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">Contact Form</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Send us a Message</h2>
              <p className="mt-4 text-lg text-slate-600">
                Have a question about our water treatment solutions? Fill out the form and we&rsquo;ll get back to you shortly.
              </p>
            </div>

            {status === 'success' && (
              <div className="mb-8 flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-brand-800">
                <CheckCircle2 className="mt-0.5 flex-shrink-0 text-brand-600" size={20} />
                <div>
                  <p className="font-semibold">Thank you for your message!</p>
                  <p className="text-sm">We&rsquo;ve received your query and will respond within 24 hours.</p>
                </div>
              </div>
            )}
            {status === 'error' && (
              <div className="mb-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
                <AlertCircle className="mt-0.5 flex-shrink-0 text-red-600" size={20} />
                <div>
                  <p className="font-semibold">Something went wrong.</p>
                  <p className="text-sm">Please try again, or email us directly at aquafiersolution@gmail.com.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-800">Full Name *</label>
                  <input type="text" id="name" name="name" required className={inputClass} placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-800">Email Address *</label>
                  <input type="email" id="email" name="email" required className={inputClass} placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-800">Phone Number</label>
                  <input type="tel" id="phone" name="phone" className={inputClass} placeholder="+92 300 123 4567" />
                </div>
                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-800">Subject *</label>
                  <input type="text" id="subject" name="subject" required className={inputClass} placeholder="What is this about?" />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-800">Message *</label>
                <textarea id="message" name="message" required rows={6} className={`${inputClass} resize-none`} placeholder="Tell us about your water treatment needs..." />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="brand-gradient w-full rounded-lg py-3.5 font-semibold text-white shadow-sm transition-all hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>

              <p className="mt-4 text-center text-xs text-slate-500">
                We respect your privacy. Your information will never be shared with third parties.
              </p>
            </form>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="brand-gradient-deep relative overflow-hidden rounded-3xl px-8 py-12 text-center text-white">
              <div className="absolute -top-16 -right-10 w-64 h-64 bg-brand-500/30 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">Need Immediate Assistance?</h2>
                <p className="text-brand-100 mb-2">
                  Call us at <a href="tel:+923392004842" className="font-semibold text-white underline">+92-339-2004842</a>{' '}
                  or email <a href="mailto:aquafiersolution@gmail.com" className="font-semibold text-white underline">aquafiersolution@gmail.com</a>
                </p>
                <p className="text-sm text-brand-200">Available for consultations and inquiries all over Lahore.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
