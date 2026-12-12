import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function GuptaClinicCaseStudy() {
  useEffect(() => {
    updatePageMetadata('guptaCase')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Case Study: Gupta Computerised Homeopathic and Skin Clinic</h1>
      <p className="text-xl text-slate-700 mb-12">
        How we helped a specialized homeopathic clinic achieve top search visibility for unique medical services in Mumbai.
      </p>

      <section className="mb-12 bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
        <p className="text-slate-700 mb-4">
          Gupta Computerised Homeopathic and Skin Clinic is a specialized medical practice offering homeopathic treatments and dermatological services in Mumbai. The clinic faced a critical problem: despite offering specialized services, it was nearly invisible in local search results when patients searched for homeopathic doctors or skin specialists in the area.
        </p>
        <div className="mt-6 space-y-2">
          <p className="text-slate-700"><strong>Key Issues:</strong></p>
          <ul className="text-slate-700 space-y-2 ml-4">
            <li>• Weak local search visibility despite established practice</li>
            <li>• Limited online presence and outdated information</li>
            <li>• Few patient reviews and minimal social proof</li>
            <li>• No schema markup or medical credibility signals</li>
            <li>• Low organic traffic from patient searches</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Strategy</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-green-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-green-700">1. Medical Content Development</h3>
            <p className="text-slate-700">
              We created comprehensive, authoritative content about homeopathic treatments and dermatological conditions. Each page was optimized for specific patient searches while maintaining medical accuracy and E-E-A-T guidelines.
            </p>
          </div>

          <div className="border-l-4 border-green-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-green-700">2. Local Search Optimization</h3>
            <p className="text-slate-700">
              We optimized the clinic's Google Business Profile with accurate information, service categories, photos, and regular updates. We built consistent citations across medical directories and local business listings.
            </p>
          </div>

          <div className="border-l-4 border-green-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-green-700">3. Schema Markup & Structured Data</h3>
            <p className="text-slate-700">
              We implemented MedicalBusiness, Doctor, and Service schema markup to help Google understand the clinic's specialties, credentials, and services offered.
            </p>
          </div>

          <div className="border-l-4 border-green-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-green-700">4. Review & Reputation Management</h3>
            <p className="text-slate-700">
              We implemented a systematic approach to gather patient reviews and manage online reputation, building trust and social proof.
            </p>
          </div>

          <div className="border-l-4 border-green-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-green-700">5. Technical SEO</h3>
            <p className="text-slate-700">
              We optimized site speed, mobile responsiveness, and crawlability to ensure search engines could effectively index and rank the clinic's content.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Results Achieved</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-green-700 mb-2">Search Visibility</h3>
            <p className="text-slate-700">
              Clinic now ranks in top 3 positions for local searches: "homeopathic doctor in Mumbai", "skin specialist in [neighborhood]", and specialty-specific searches.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-green-700 mb-2">Organic Traffic</h3>
            <p className="text-slate-700">
              Monthly organic search traffic increased significantly from medical patients actively searching for homeopathic and dermatological services.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-green-700 mb-2">Patient Inquiries</h3>
            <p className="text-slate-700">
              Direct increase in patient calls, appointment requests, and inquiries from Google Search and Google Maps.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-green-700 mb-2">Reputation</h3>
            <p className="text-slate-700">
              Strong online reputation with numerous patient reviews highlighting specialized expertise and care quality.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12 bg-gradient-to-r from-blue-50 to-slate-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Key Takeaway</h2>
        <p className="text-slate-700 text-lg">
          Specialized medical practices need specialized SEO. By combining medical content expertise, local search optimization, and credibility signals, we transformed Gupta Clinic from an invisible local business into a discoverable destination for patients seeking homeopathic and skin treatments in Mumbai.
        </p>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Your Clinic Can Achieve Similar Results</h2>
        <p className="text-slate-700 mb-6">
          If you're a healthcare provider wanting to increase patient visibility and attract more inquiries through search, we can help.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Medical%20Clinic%20SEO%20-%20Similar%20to%20Gupta"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Schedule Consultation
        </a>
      </section>
    </main>
  )
}
