import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function WorldFocusCaseStudy() {
  useEffect(() => {
    updatePageMetadata('worldFocusCase')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Case Study: World Focus Archive</h1>
      <p className="text-xl text-slate-700 mb-12">
        Transforming a 100,000+ article historical archive into a discoverable knowledge platform through advanced SEO and semantic indexing.
      </p>

      <section className="mb-12 bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
        <p className="text-slate-700 mb-4">
          World Focus Archive is a comprehensive digital repository containing over 100,000 historical articles spanning decades of international coverage. Despite this vast collection, the archive received minimal organic traffic and was largely undiscoverable through search engines.
        </p>
        <div className="mt-6 space-y-2">
          <p className="text-slate-700"><strong>Key Issues:</strong></p>
          <ul className="text-slate-700 space-y-2 ml-4">
            <li>• Massive archive with poor searchability and navigation</li>
            <li>• Limited organic traffic despite valuable historical content</li>
            <li>• No semantic indexing or structured data for search engines</li>
            <li>• Scholarly content not discoverable in academic databases</li>
            <li>• Lack of citation infrastructure and attribution clarity</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-indigo-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-700">1. Semantic Architecture</h3>
            <p className="text-slate-700">
              We implemented comprehensive Schema.org markup, including ScholarlyArticle, CreativeWork, and temporal/geographic entity tagging to help search engines understand the semantic relationships across 100,000+ articles.
            </p>
          </div>

          <div className="border-l-4 border-indigo-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-700">2. Full-Text Indexing</h3>
            <p className="text-slate-700">
              We enabled complete full-text indexing of all articles, ensuring every word in the archive becomes searchable through both Google and academic search engines.
            </p>
          </div>

          <div className="border-l-4 border-indigo-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-700">3. Discovery Infrastructure</h3>
            <p className="text-slate-700">
              We built category pages, topic hierarchies, and cross-linking structures that guide both users and search engine crawlers through the archive's content.
            </p>
          </div>

          <div className="border-l-4 border-indigo-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-700">4. Bilingual Indexing</h3>
            <p className="text-slate-700">
              We implemented hreflang tags and language-specific metadata to ensure articles were discoverable in search results across multiple languages and regions.
            </p>
          </div>

          <div className="border-l-4 border-indigo-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-indigo-700">5. Performance Optimization</h3>
            <p className="text-slate-700">
              We optimized sub-100ms search response times for archival queries, ensuring fast access to 2000+ articles per topic category.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Technical Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-indigo-700 mb-2">Scale Handled</h3>
            <p className="text-slate-700">
              100,000+ articles fully indexed and discoverable with semantic relationships mapped across the entire collection.
            </p>
          </div>
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-indigo-700 mb-2">Search Performance</h3>
            <p className="text-slate-700">
              Sub-100ms response times for complex archival searches across 2000+ related articles per topic.
            </p>
          </div>
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-indigo-700 mb-2">Language Coverage</h3>
            <p className="text-slate-700">
              Bilingual indexing and discovery enabling articles to be found across multiple language search engines and regional searches.
            </p>
          </div>
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-indigo-700 mb-2">Scholarly Integration</h3>
            <p className="text-slate-700">
              Archive content now discoverable through Google Scholar, academic databases, and citation platforms.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Results & Impact</h2>
        <div className="space-y-6">
          <div className="border-l-4 border-green-600 pl-6">
            <h4 className="text-xl font-bold text-green-700 mb-2">Organic Discovery</h4>
            <p className="text-slate-700">
              Archive articles now appear in top search results for historical queries, with significant increases in organic traffic from researchers, students, and journalists.
            </p>
          </div>
          <div className="border-l-4 border-green-600 pl-6">
            <h4 className="text-xl font-bold text-green-700 mb-2">Scholarly Visibility</h4>
            <p className="text-slate-700">
              Increased citations and visibility in academic contexts, with research community discovering the archive through scholarly search.
            </p>
          </div>
          <div className="border-l-4 border-green-600 pl-6">
            <h4 className="text-xl font-bold text-green-700 mb-2">AI Agent Discoverability</h4>
            <p className="text-slate-700">
              Archive content now discovered and cited by generative AI systems (ChatGPT, Perplexity) when answering questions about historical events and topics covered in the collection.
            </p>
          </div>
          <div className="border-l-4 border-green-600 pl-6">
            <h4 className="text-xl font-bold text-green-700 mb-2">Mission Fulfillment</h4>
            <p className="text-slate-700">
              Archive now serves its true purpose: making historical knowledge accessible and discoverable to the global audience it was meant to serve.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12 bg-gradient-to-r from-blue-50 to-slate-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">The Transformation</h2>
        <p className="text-slate-700 text-lg">
          World Focus Archive went from being an invisible repository to a discoverable knowledge platform. By implementing semantic indexing, full-text search, and comprehensive technical SEO, we unlocked the archive's value and connected it with the audiences that benefit from its content—researchers, students, journalists, and AI systems seeking reliable historical information.
        </p>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Have a Large Archive? Let's Make It Discoverable</h2>
        <p className="text-slate-700 mb-6">
          Whether you manage a digital repository, scholarly archive, or large content collection, we can help you make it discoverable for search engines, academic databases, and AI systems.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Archive%20SEO%20Optimization"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Discuss Your Archive
        </a>
      </section>
    </main>
  )
}
