import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Cookie Policy - Aquafier | Water Treatment Solutions',
  description: 'Aquafier cookie policy. Learn what cookies we use, why we use them, and how you can control them.',
  alternates: { canonical: '/cookie-policy' },
}

const sections = [
  {
    h: 'What Are Cookies',
    p: 'Cookies are small text files placed on your device when you visit a website. They help the site work properly, remember your preferences, and understand how the site is used.',
  },
  {
    h: 'How We Use Cookies',
    p: 'We use cookies to keep the website functioning, remember your cookie consent choice, measure site performance, and improve your browsing experience. We do not use cookies to collect sensitive personal information without your consent.',
  },
  {
    h: 'Types of Cookies We Use',
    list: [
      'Essential cookies: required for the website to function, including remembering your consent preference.',
      'Analytics cookies: help us understand how visitors use the site so we can improve it.',
      'Preference cookies: remember choices you make to give you a better experience.',
    ],
  },
  {
    h: 'Managing Your Cookies',
    p: 'When you first visit our site, you can choose to accept all cookies or essential cookies only. You can also control or delete cookies through your browser settings at any time. Please note that disabling some cookies may affect how the website works.',
  },
  {
    h: 'Third-Party Cookies',
    p: 'Some cookies may be set by third-party services we use, such as analytics providers. These third parties have their own privacy and cookie policies, which we encourage you to review.',
  },
  {
    h: 'Updates to This Policy',
    p: 'We may update this Cookie Policy from time to time to reflect changes in technology or regulation. Any updates will be posted on this page.',
  },
]

export default function CookiePolicy() {
  return (
    <>
      <Header />
      <main className="w-full">
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Cookie Policy</h1>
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
                This Cookie Policy explains how Aquafier uses cookies and similar technologies on our website.
                It should be read alongside our Privacy Policy.
              </p>
              {sections.map((s) => (
                <div key={s.h}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.h}</h2>
                  {s.p && <p>{s.p}</p>}
                  {s.list && (
                    <ul className="list-disc list-inside space-y-2 pl-2">
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Contact Us</h2>
                <p className="mb-4">If you have any questions about our use of cookies, please contact us:</p>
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
