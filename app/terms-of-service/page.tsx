import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Terms of Service - Aquafier | Water Treatment Solutions',
  description: 'Aquafier terms of service. The terms and conditions that govern the use of our website and water treatment services.',
  alternates: { canonical: '/terms-of-service' },
}

const sections = [
  {
    h: 'Acceptance of Terms',
    p: 'By accessing or using the Aquafier website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.',
  },
  {
    h: 'Our Services',
    p: 'Aquafier provides water treatment, purification, filtration, installation, maintenance, and water quality testing services across Lahore, Pakistan. Product specifications, availability, and pricing are subject to change without notice. Any quotes provided are estimates and may be revised after an on-site assessment.',
  },
  {
    h: 'Quotes and Payments',
    p: 'Quotes shared through WhatsApp, email, phone, or our website are valid for the period stated and may vary based on site conditions and product availability. Payment terms are agreed in writing before any installation or service begins.',
  },
  {
    h: 'Warranties',
    p: 'Products carry manufacturer warranties as described at the time of purchase. Warranty coverage applies only when systems are installed, used, and maintained according to our guidelines. Warranties do not cover damage from misuse, unauthorized modification, or normal wear of consumable parts such as filters.',
  },
  {
    h: 'Customer Responsibilities',
    p: 'You agree to provide accurate information, allow reasonable access for installation and servicing, and follow recommended maintenance schedules. Failure to maintain a system as advised may affect its performance and warranty.',
  },
  {
    h: 'Limitation of Liability',
    p: 'To the fullest extent permitted by law, Aquafier shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website, products, or services. Our total liability is limited to the amount paid for the relevant product or service.',
  },
  {
    h: 'Intellectual Property',
    p: 'All content on this website, including text, graphics, logos, and images, is the property of Aquafier and protected by applicable laws. You may not reproduce or reuse our content without prior written permission.',
  },
  {
    h: 'Changes to These Terms',
    p: 'We may update these Terms of Service from time to time. Continued use of our website or services after changes are posted constitutes acceptance of the updated terms.',
  },
]

export default function TermsOfService() {
  return (
    <>
      <Header />
      <main className="w-full">
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Terms of Service</h1>
            <p className="mt-3 text-brand-100">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <svg className="block w-full -mb-px text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8 text-slate-700 leading-relaxed">
              <p>
                These Terms of Service govern your use of the Aquafier website and the products and services we provide.
                Please read them carefully.
              </p>
              {sections.map((s) => (
                <div key={s.h}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.h}</h2>
                  <p>{s.p}</p>
                </div>
              ))}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Contact Us</h2>
                <p className="mb-4">If you have any questions about these Terms of Service, please contact us:</p>
                <div className="bg-brand-50 p-6 rounded-xl space-y-2">
                  <p><strong>Email:</strong> aquafiersolution@gmail.com</p>
                  <p><strong>Phone:</strong> +92 339 2004842</p>
                  <p><strong>Address:</strong> Multan Road, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
