'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Phone, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('https://formsubmit.co/aquafiersolution@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: (e.currentTarget.elements.namedItem('name') as HTMLInputElement).value,
          email: (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value,
          phone: (e.currentTarget.elements.namedItem('phone') as HTMLInputElement).value,
          subject: (e.currentTarget.elements.namedItem('subject') as HTMLInputElement).value,
          message: (e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement).value,
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        ;(e.target as HTMLFormElement).reset()
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-100 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-balance text-slate-900">Get in Touch with Aquafier</h1>
            <p className="text-xl text-slate-600">Our water treatment experts are ready to help you find the perfect solution</p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {/* Email Card */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-teal-400 transition-colors shadow-sm hover:shadow-md">
                <div className="w-14 h-14 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                  <Mail className="text-teal-600" size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
                <p className="text-slate-600 text-sm mb-3">Send us your query anytime</p>
                <a href="mailto:aquafiersolution@gmail.com" className="text-teal-600 hover:text-teal-700 font-semibold">
                  aquafiersolution@gmail.com
                </a>
              </div>

              {/* Phone Card */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-teal-400 transition-colors shadow-sm hover:shadow-md">
                <div className="w-14 h-14 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="text-teal-600" size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
                <p className="text-slate-600 text-sm mb-3">Call us for immediate assistance</p>
                <a href="tel:+923392004842" className="text-teal-600 hover:text-teal-700 font-semibold">
                  +92-339-2004842
                </a>
              </div>

              {/* Address Card */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-teal-400 transition-colors shadow-sm hover:shadow-md">
                <div className="w-14 h-14 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="text-teal-600" size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Location</h3>
                <p className="text-slate-600 text-sm">
                  Multan Road<br />
                  Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Send us a Message</h2>
              <p className="text-lg text-slate-600">
                Have a question about our water treatment solutions? Fill out the form below and we&apos;ll get back to you shortly.
              </p>
            </div>

            {/* Success Message */}
            {submitted && (
              <div className="mb-8 p-4 bg-green-50 border-l-4 border-green-500 text-green-800 rounded">
                <p className="font-semibold">Thank you for your message!</p>
                <p className="text-sm">We&apos;ve received your query and will respond within 24 hours.</p>
              </div>
            )}

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-colors"
                    placeholder="+92 300 123 4567"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-900 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-colors"
                    placeholder="What is this about?"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200 transition-colors resize-none"
                  placeholder="Tell us about your water treatment needs..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-slate-500 mt-4 text-center">
                We respect your privacy. Your information will never be shared with third parties.
              </p>
            </form>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Need Immediate Assistance?</h2>
            <p className="text-slate-300 mb-6">Call us at <strong className="text-teal-400">+92-339-2004842</strong> or email us at <strong className="text-teal-400">aquafiersolution@gmail.com</strong></p>
            <p className="text-slate-400 text-sm">Available for consultations and inquiries</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
