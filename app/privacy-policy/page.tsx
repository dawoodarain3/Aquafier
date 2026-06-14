import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Privacy Policy - Aquafier | Water Treatment Solutions',
  description: 'Aquafier privacy policy. Learn how we collect, use, and protect your personal information.',
  alternates: { canonical: '/privacy-policy' },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative overflow-hidden brand-gradient-deep text-white">
          <div className="absolute -top-24 -right-16 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Privacy Policy</h1>
            <p className="mt-3 text-brand-100">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <svg className="block w-full -mb-px text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80h1440V32c-180 32-420 48-720 16C420 16 180 24 0 48v32Z" fill="currentColor" />
          </svg>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8 text-slate-700 leading-relaxed">
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
                <p>
                  Aquafier ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website www.aquafiersolution.com and use our services.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Information We Collect</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Personal Information</h3>
                    <p>
                      When you contact us through our website, email, or phone, we collect information such as your name, email address, phone number, address, and any other information you choose to provide.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Automatically Collected Information</h3>
                    <p>
                      When you visit our website, we automatically collect certain information about your device, including but not limited to: IP address, browser type, operating system, pages visited, and time spent on pages. This information is collected through cookies and similar tracking technologies.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Use Information */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To send you updates and promotional materials (with your consent)</li>
                  <li>To improve our website functionality and user experience</li>
                  <li>To analyze website usage and trends</li>
                  <li>To comply with legal obligations</li>
                  <li>To prevent fraud and enhance security</li>
                </ul>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookies and Tracking Technologies</h2>
                <p className="mb-4">
                  We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small data files stored on your device that help us remember your preferences and track site usage.
                </p>
                <p>
                  You can control cookie settings through your browser preferences. However, disabling cookies may limit your ability to use certain features of our website.
                </p>
              </div>

              {/* Information Sharing */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Sharing Your Information</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.
                </p>
              </div>

              {/* Security */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
                </p>
              </div>

              {/* Third Party Links */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Links</h2>
                <p>
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
                </p>
              </div>

              {/* Retention */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Retention</h2>
                <p>
                  We retain your personal information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your information by contacting us.
                </p>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Privacy Rights</h2>
                <p className="mb-4">
                  Depending on your location, you may have the following rights:
                </p>
                <ul className="list-disc list-inside space-y-2 pl-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
                <p className="mb-4">
                  If you have questions about this Privacy Policy or our privacy practices, please contact us:
                </p>
                <div className="bg-slate-100 p-6 rounded-lg space-y-2">
                  <p><strong>Email:</strong> aquafiersolution@gmail.com</p>
                  <p><strong>Phone:</strong> +92 339 2004842</p>
                  <p><strong>Address:</strong> Multan Road, Lahore</p>
                  <p><strong>Website:</strong> www.aquafiersolution.com</p>
                </div>
              </div>

              {/* Updates */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Updates to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices, technology, and legal requirements. We encourage you to review this policy regularly to stay informed about how we protect your information.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
