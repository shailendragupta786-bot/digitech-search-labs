import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function GoogleMaps3PackSEO() {
  useEffect(() => {
    updatePageMetadata('googleMaps3Pack')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Google Maps 3-Pack SEO</h1>
      <p className="text-xl text-slate-700 mb-12">
        Dominate local search results and appear in the Google Local Pack—the three highest-ranking local businesses shown in search results.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">What is the Google Local Pack?</h2>
        <p className="text-slate-700 mb-4">
          When users search for businesses with local intent ("plumber near me", "restaurants in Mumbai"), Google displays three local businesses with their locations on a map. This is called the Local Pack or 3-Pack. Appearing in these three positions is crucial for attracting local customers.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Optimization Strategy</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">Google Business Profile (GBP)</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Complete and accurate business information</li>
              <li>• Category selection and optimization</li>
              <li>• Service area definition</li>
              <li>• Posts and updates strategy</li>
              <li>• Q&A management</li>
            </ul>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">Citation Building</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Consistent NAP (Name, Address, Phone) across directories</li>
              <li>• High-quality business listings</li>
              <li>• Industry-specific directories</li>
              <li>• Citation consistency audit</li>
            </ul>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">Review Management</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Review generation campaigns</li>
              <li>• Response strategy for reviews</li>
              <li>• Reputation monitoring</li>
              <li>• Rating optimization</li>
            </ul>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">Local Content & Link Building</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Location-specific content pages</li>
              <li>• Local link acquisition</li>
              <li>• Community involvement documentation</li>
              <li>• Schema markup optimization</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Why It Matters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="text-lg font-bold text-green-700 mb-2">Higher Visibility</h4>
            <p className="text-slate-700">
              The Local Pack appears above traditional organic results for location-based searches.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="text-lg font-bold text-green-700 mb-2">More Customers</h4>
            <p className="text-slate-700">
              Studies show 76% of mobile searches result in immediate store visits or calls.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="text-lg font-bold text-green-700 mb-2">Competitive Edge</h4>
            <p className="text-slate-700">
              Only three positions available means beating competitors for limited high-value placement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Ready to Rank in the Google Local Pack?</h2>
        <p className="text-slate-700 mb-6">
          Let us help your business appear prominently when local customers search for your services.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Google%20Local%20Pack%20SEO%20Inquiry"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Get Local SEO Audit
        </a>
      </section>
    </main>
  )
}
