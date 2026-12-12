import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function ArchiveDigitizationSEO() {
  useEffect(() => {
    updatePageMetadata('archiveDigitization')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Archive Digitization & SEO</h1>
      <p className="text-xl text-slate-700 mb-12">
        Transform historical content and digital repositories into discoverable knowledge platforms through advanced semantic SEO and full-text indexing.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
        <p className="text-slate-700 mb-4">
          Historical archives, scholarly repositories, and large document collections often remain hidden from search engines. Even with millions of articles, these resources receive minimal organic traffic because they lack proper indexing, semantic structure, and discoverability optimization.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Solution</h2>
        <div className="space-y-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Semantic Indexing</h3>
            <p className="text-slate-700 mb-3">
              We implement structured data (Schema.org) to help search engines understand the semantic relationships in your archive:
            </p>
            <ul className="text-slate-700 space-y-2">
              <li>• ScholarlyArticle markup for research papers</li>
              <li>• CreativeWork schema for archival content</li>
              <li>• Person, Place, Organization entities</li>
              <li>• Temporal and subject-based relationships</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Full-Text Search Optimization</h3>
            <p className="text-slate-700 mb-3">
              Make every document findable with comprehensive indexing:
            </p>
            <ul className="text-slate-700 space-y-2">
              <li>• Full-text extraction and indexing</li>
              <li>• OCR for scanned historical documents</li>
              <li>• Searchable metadata and abstracts</li>
              <li>• Keyword extraction and tagging</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Content Discovery Architecture</h3>
            <p className="text-slate-700 mb-3">
              Build pathways for users and search engines to discover content:
            </p>
            <ul className="text-slate-700 space-y-2">
              <li>• Hierarchical navigation and category pages</li>
              <li>• Browse-based discovery interfaces</li>
              <li>• Faceted search and filtering</li>
              <li>• Cross-linking and related content</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Technical Infrastructure</h3>
            <p className="text-slate-700 mb-3">
              Optimize backend systems for search engine crawling:
            </p>
            <ul className="text-slate-700 space-y-2">
              <li>• XML sitemaps for large archives</li>
              <li>• Robots.txt optimization</li>
              <li>• Crawl budget management</li>
              <li>• Page load speed optimization</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Impact & Results</h2>
        <ul className="text-slate-700 space-y-3 text-lg">
          <li>✓ Increased organic search traffic to archived content</li>
          <li>✓ Higher discoverability through Google Scholar and academic search engines</li>
          <li>✓ Better visibility in generative AI search results</li>
          <li>✓ Improved citation metrics for scholarly archives</li>
          <li>✓ Enhanced user engagement with historical content</li>
          <li>✓ Better preservation of institutional knowledge</li>
        </ul>
      </section>

      <section className="bg-gradient-to-r from-blue-50 to-slate-50 p-8 rounded-lg mb-12">
        <h2 className="text-3xl font-bold mb-4">Why Digital Archives Matter</h2>
        <p className="text-slate-700">
          Archives are more than repositories—they're knowledge systems. When properly indexed and optimized, they become discoverable research platforms that serve scholars, journalists, students, and the public. Our approach ensures your archival content reaches the audiences that need it most.
        </p>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Make Your Archive Discoverable</h2>
        <p className="text-slate-700 mb-6">
          Contact us to discuss how we can optimize your digital archive or repository for search visibility.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Archive%20Digitization%20SEO%20Inquiry"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Schedule Archive Consultation
        </a>
      </section>
    </main>
  )
}
