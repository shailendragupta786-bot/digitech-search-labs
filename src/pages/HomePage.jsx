import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { updatePageMeta } from '../utils/seo'

export default function HomePage() {
  useEffect(() => {
    updatePageMetadata('home')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Advanced SEO Solutions for Modern Search
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Specialized expertise for medical clinics, local search, digital archives, and generative AI search engines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services/medical-clinic-seo" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition">
              Get Started
            </Link>
            <Link to="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/services/medical-clinic-seo" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Medical Clinic SEO</h3>
              <p className="text-slate-700 mb-4">
                Increase patient visibility and local search rankings for healthcare providers.
              </p>
              <span className="text-blue-600 font-bold">Learn More →</span>
            </Link>

            <Link to="/services/google-maps-3pack" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Google Maps 3-Pack SEO</h3>
              <p className="text-slate-700 mb-4">
                Dominate local search results with top rankings in Google Local Pack.
              </p>
              <span className="text-blue-600 font-bold">Learn More →</span>
            </Link>

            <Link to="/services/archive-digitization" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Archive Digitization</h3>
              <p className="text-slate-700 mb-4">
                Make historical content and scholarly articles discoverable through semantic search.
              </p>
              <span className="text-blue-600 font-bold">Learn More →</span>
            </Link>

            <Link to="/services/generative-engine-optimization" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Generative Search Engine Optimization</h3>
              <p className="text-slate-700 mb-4">
                Optimize for ChatGPT, Perplexity, and other AI-powered search engines.
              </p>
              <span className="text-blue-600 font-bold">Learn More →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/case-studies/gupta-clinic" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Gupta Computerised Homeopathic and Skin Clinic</h3>
              <p className="text-slate-700 mb-4">
                Specialized homeopathic clinic in Mumbai achieved top search visibility for unique medical services.
              </p>
              <span className="text-blue-600 font-bold">Read Case Study →</span>
            </Link>

            <Link to="/case-studies/world-focus-archive" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4 text-blue-600">World Focus Archive</h3>
              <p className="text-slate-700 mb-4">
                Transformed a 100,000+ article historical archive into a discoverable knowledge platform.
              </p>
              <span className="text-blue-600 font-bold">Read Case Study →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Search Presence?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss how we can optimize your content for today's search landscape.
          </p>
          <a
            href="mailto:hello@digitechsearchlabs.com"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition inline-block"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  )
}
