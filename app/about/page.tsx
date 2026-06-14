import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'About Aquafier - Water Treatment Expert | 15+ Years Experience',
  description: 'Learn about Aquafier, a trusted water treatment company with 15+ years of expertise in providing pure water solutions for homes and businesses.',
  keywords: 'about Aquafier, water treatment company, water purification expert, trusted water solutions',
  alternates: { canonical: '/about' },
}

export default function About() {
  return (
    <>
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-sky-50 to-white border-b border-slate-100 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-slate-900">About Aquafier</h1>
            <p className="text-xl text-slate-600">Dedicated to providing clean, safe water solutions since 2009</p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Aquafier was founded with a simple mission: to provide access to clean, pure water for everyone. With over 15 years of experience in the water treatment industry, we have become a trusted name in water purification and filtration.
                </p>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  Our team of experts combines cutting-edge technology with proven methodologies to deliver water treatment solutions that exceed industry standards. We are committed to innovation, quality, and customer satisfaction.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Today, we serve over 500 satisfied customers across residential and commercial sectors, providing custom water treatment solutions tailored to specific needs.
                </p>
              </div>
              <div className="bg-gradient-to-br from-teal-500 to-sky-500 rounded-xl h-96 flex items-center justify-center text-white">
                <div className="text-center">
                  <p className="text-6xl font-bold mb-2">15+</p>
                  <p className="text-xl">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  To deliver superior water treatment solutions that ensure pure, safe, and healthy water for families and businesses. We are dedicated to protecting public health through innovative purification technology and exceptional service.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed">
                  To be the most trusted water treatment company, recognized for reliability, innovation, and commitment to environmental sustainability. We aim to make clean water accessible to every community we serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Quality First</h3>
                    <p className="text-slate-600">
                      We prioritize quality in every aspect of our work, from product selection to installation and maintenance.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Customer Focus</h3>
                    <p className="text-slate-600">
                      Your satisfaction is our success. We provide personalized solutions and 24/7 support for every customer.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Innovation</h3>
                    <p className="text-slate-600">
                      We continuously invest in research and development to bring the latest water treatment technology.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Sustainability</h3>
                    <p className="text-slate-600">
                      We are committed to environmental responsibility and eco-friendly water treatment solutions.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Integrity</h3>
                    <p className="text-slate-600">
                      We conduct our business with honesty, transparency, and accountability to all stakeholders.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-teal-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Expertise</h3>
                    <p className="text-slate-600">
                      Our team of certified professionals brings extensive knowledge and experience in water treatment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12 text-center">Why Customers Choose Aquafier</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">01</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Proven Track Record</h3>
                  <p className="text-slate-600">15+ years of reliable service with consistent customer satisfaction</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">02</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Advanced Technology</h3>
                  <p className="text-slate-600">State-of-the-art water treatment systems and equipment</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">03</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Expert Team</h3>
                  <p className="text-slate-600">Certified professionals with extensive water treatment expertise</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">04</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Comprehensive Solutions</h3>
                  <p className="text-slate-600">Custom solutions for residential and commercial water needs</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">05</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">Competitive Pricing</h3>
                  <p className="text-slate-600">Best value for quality water treatment services</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl font-bold text-teal-600 flex-shrink-0">06</div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">24/7 Support</h3>
                  <p className="text-slate-600">Always available when you need assistance or maintenance</p>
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
