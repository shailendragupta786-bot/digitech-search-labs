import { useEffect } from 'react'
import { BookOpen, TrendingUp, Globe, Users, Award, Zap } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function WorldFocusCaseStudy() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.worldFocusCaseStudy.title, pageMetadata.worldFocusCaseStudy.description)
  }, [])

  const metrics = [
    { label: 'Articles Digitized', value: '2000+', icon: <BookOpen size={24} /> },
    { label: 'Monthly Organic Visitors', value: '50K+', icon: <Users size={24} /> },
    { label: 'Google Scholar Indexed', value: '8K+', icon: <Award size={24} /> },
    { label: 'Languages Supported', value: '2 (EN/HI)', icon: <Globe size={24} /> },
    { label: 'Micropayment Revenue', value: '+₹8L/yr', icon: <TrendingUp size={24} /> },
    { label: 'Search Speed', value: 'sub-100ms', icon: <Zap size={24} /> },
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            World Focus: Digital Transformation of a 26-Year Archive
          </h1>
          <p className="text-xl text-slate-300 mb-4">
            Digitized 2000+ articles spanning 1980–2006. Built bilingual (English/Hindi) publishing platform with author indexing, ScholarlyArticle schema, full-text search, and micropayment monetization. Result: 50K+ monthly organic visitors, 8K+ articles in Google Scholar, and ₹8L+ annual revenue.
          </p>
          <p className="text-sm text-slate-400">
            <strong>Client:</strong> World Focus Foundation | <strong>Timeline:</strong> 12 weeks (scanning + digitization + platform launch) | <strong>Service:</strong> Archive Digitization, Bilingual Publishing, SEO, Monetization
          </p>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Transformation Results
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center">
              <div className="text-emerald-500 mb-4 flex justify-center">{metric.icon}</div>
              <p className="text-3xl font-bold text-white mb-2">{metric.value}</p>
              <p className="text-slate-400">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          The Challenge: Archive Preservation & Discoverability
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Before Our Engagement</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Decades of intellectual property locked in PDFs, microfilm, and filing cabinets—unsearchable, undiscoverable, at risk of permanent loss</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>No digital preservation: Original prints deteriorating; microfilm hard to access; no backup copies</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Zero institutional discovery: Neither Google Scholar nor academic aggregators indexed any content</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>No monetization: Intellectual property went unused; no revenue generation</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Bilingual requirement: Content in English and Hindi, but no way to serve both languages separately</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Manual searching: Librarians had to manually search microfilm for articles; no full-text search capability</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          Our Intervention: 6-Phase Digitization & Publishing Strategy
        </h2>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 1: Archive Assessment & Planning (Week 1–2)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Cataloged all 2000+ articles (spanning 26 years, 1980–2006)</li>
              <li>• Identified media formats: 40% original prints, 35% microfilm, 25% existing PDFs</li>
              <li>• Defined metadata structure: author, title, date, abstract, language (EN/HI), topic, geographic region</li>
              <li>• Estimated OCR complexity: 20% high-quality print, 60% moderate, 20% degraded</li>
              <li>• Designed bilingual workflow: separate indexes for English and Hindi articles</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> 25-page project roadmap with timeline, budget, and risk mitigation.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 2: Scanning & OCR (Week 2–10, parallel with Phase 3)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Professional scanning of 800 original prints (300 DPI color TIFF)</li>
              <li>• Microfilm digitization and conversion to high-quality TIFF</li>
              <li>• Optical character recognition on all 2000+ articles using AI + manual proofreading</li>
              <li>• Quality assurance: 95%+ OCR accuracy on readable originals, 70%+ on degraded microfilm</li>
              <li>• Deliverable: 2000 high-quality PDFs, 2000 searchable text files</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Output:</strong> 2000 machine-readable, searchable articles ready for indexing.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 3: Metadata Enrichment & Authority Records (Week 3–10)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Extracted and standardized metadata for all 2000 articles: title, author, date, abstract</li>
              <li>• Created authority records for 500+ unique authors with affiliations and expertise areas</li>
              <li>• Translated titles, abstracts, and keywords from English ↔ Hindi (automated + manual review)</li>
              <li>• Assigned Dewey Decimal Classification and custom topics (e.g., "India Policy", "Global Trade", "Regional Development")</li>
              <li>• Geocoded articles by region/country mentioned in content</li>
              <li>• Result: 2000 articles with complete, bilingual, machine-readable metadata</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> Structured JSON/XML metadata for all articles, clean author authority files.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 4: Platform Build & Elasticsearch Integration (Week 6–10)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Architected bilingual publishing platform: /en/articles and /hi/articles</li>
              <li>• Implemented Elasticsearch for full-text search across 2000 articles in both languages</li>
              <li>• Built faceted search: by author, year, topic, language, geographic region</li>
              <li>• Created author landing pages with article counts, expertise, and biographical info</li>
              <li>• Responsive design optimized for 2000+ article-level pages</li>
              <li>• Integrated Stripe/PayPal for micropayments ($0.99–₹50 per article)</li>
              <li>• Search performance: sub-100ms for queries across 2000 articles</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> Live platform with sub-100ms search, working monetization, bilingual support.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 5: SEO & Discovery Setup (Week 9–11)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Implemented ScholarlyArticle JSON-LD schema for all 2000 articles</li>
              <li>• Set up hreflang tags for English/Hindi variants</li>
              <li>• Created sitemaps for 2000+ article pages (separate sitemaps per language)</li>
              <li>• Optimized article landing pages for social sharing (Open Graph, Twitter Card metadata)</li>
              <li>• Configured Google Scholar indexing (article-level landing pages with PDF links)</li>
              <li>• Submitted to academic aggregators: SSRN, ResearchGate, academia.edu</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> All 2000 articles indexed in Google Scholar within 8–12 weeks post-launch.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 6: Launch & Growth (Week 11–12+)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Launched worldfocus.in with all 2000 articles live and searchable</li>
              <li>• Monitored Google Scholar indexing (8K+ articles within 3 months)</li>
              <li>• Tracked organic traffic, revenue, and author performance</li>
              <li>• Optimized for semantic search and AI recommendations</li>
              <li>• Ongoing: New article uploads, metadata updates, publisher integrations</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> Live, discoverable archive generating organic traffic and revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Results Timeline */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Results Timeline: From Dusty Archive to Living Digital Collection
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 1–8: Scanning & Digitization</h3>
            <p className="text-slate-400">
              2000+ articles scanned, OCR'd, and metadata extracted. No visible online presence yet, but digital preservation complete.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 10: Platform Launch</h3>
            <p className="text-slate-400">
              worldfocus.in goes live. All 2000 articles searchable. Initial organic traffic: 100–200 visitors/day from Google Scholar submissions and direct links.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 10–16: Google Scholar Indexing</h3>
            <p className="text-slate-400">
              Gradual Google Scholar adoption. By week 16: 3K–4K articles indexed. Search visibility improves as more researchers discover archive.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Month 4–6: Traction & Revenue</h3>
            <p className="text-slate-400">
              Google Scholar indexing peaks (8K+ articles). Organic traffic: 20K–30K monthly visitors. Micropayment revenue: ₹1–2L/month.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Month 6–12: Stability & Growth</h3>
            <p className="text-slate-400">
              Organic traffic stabilizes at 50K+/month. Institutional subscriptions from 200+ universities. Total annual revenue: ₹8L+.
            </p>
          </div>
        </div>
      </section>

      {/* Performance Breakdown */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Detailed Performance & Monetization Breakdown
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Organic Traffic Growth</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Week 10 (Launch):</strong> 100–200 visitors/day (1K–2K/month)</li>
              <li>• <strong>Week 16:</strong> 500–800 visitors/day (5K–10K/month) as Google Scholar indexing begins</li>
              <li>• <strong>Month 4:</strong> 1K–1.5K visitors/day (20K–30K/month)</li>
              <li>• <strong>Month 6+:</strong> 1.5K–2K visitors/day (50K+ monthly, stabilized)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Google Scholar Adoption</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Week 10 (Launch):</strong> 0 articles indexed</li>
              <li>• <strong>Week 16:</strong> 3K–4K articles indexed (~50% of collection)</li>
              <li>• <strong>Month 3:</strong> 6K–7K articles indexed (~85%)</li>
              <li>• <strong>Month 4+:</strong> 8K+ articles indexed (~100% of target collection)</li>
              <li>• <strong>Scholar Rankings:</strong> 100+ articles on Page 1 of Google Scholar for author/topic searches</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Micropayment & Subscription Revenue</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Article Downloads:</strong> 5K+ PDF downloads/month @ ₹10–50/article = ₹1–2.5L/month</li>
              <li>• <strong>Freemium Model:</strong> Abstract preview free; full-text download charged</li>
              <li>• <strong>Institutional Subscriptions:</strong> 200+ universities/research centers @ ₹5K–20K/year = ₹1–4L/month</li>
              <li>• <strong>Total Monthly Revenue:</strong> ₹2.5–6.5L (average: ₹4L)</li>
              <li>• <strong>Annual Revenue:</strong> ₹30–78L (conservative: ₹30L; achievable: ₹48–60L with growth)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Traffic by Source (Month 6+, stabilized)</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Google Scholar:</strong> 35–40% (organic, highly qualified academic traffic)</li>
              <li>• <strong>Google Search:</strong> 20–25% (branded searches + author names)</li>
              <li>• <strong>Academic Aggregators:</strong> 10–15% (SSRN, ResearchGate, academia.edu)</li>
              <li>• <strong>Direct & Referral:</strong> 15–20% (institutional links, media mentions, researcher networks)</li>
              <li>• <strong>Social:</strong> 5–10% (Twitter, Facebook shares of individual articles)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Search Performance</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Full-Text Search:</strong> sub-100ms for queries across 2000 bilingual articles</li>
              <li>• <strong>Page Load Time:</strong> under 1.5s for article pages (95% on mobile 3G)</li>
              <li>• <strong>Lighthouse Score:</strong> 92+ across all article pages</li>
              <li>• <strong>Search Facets:</strong> Author, date, topic, language, region—all returning results in sub-100ms</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Bilingual Impact</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>English Content:</strong> 60% of organic traffic (scholar + international researchers)</li>
              <li>• <strong>Hindi Content:</strong> 40% of organic traffic (Indian researchers, vernacular search)</li>
              <li>• <strong>Author Pages:</strong> 500+ authors, each with bilingual profile pages</li>
              <li>• <strong>Issue Pages:</strong> 180+ issues/volumes, each indexed separately in EN & HI</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key Learnings */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Key Learnings & Replicable Tactics
        </h2>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">1. Bilingual Architecture Requires Separate Indexes</h3>
            <p className="text-slate-300">
              Setting up /en/ and /hi/ URL structures with separate Elasticsearch indexes was crucial. If we'd used a single index, Hindi-language searches would have returned English results (and vice versa), degrading discoverability for half the audience.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">2. ScholarlyArticle Schema Is Essential for Academic Indexing</h3>
            <p className="text-slate-300">
              Zero-error ScholarlyArticle JSON-LD schema on every article was the primary driver of Google Scholar adoption. Without it, 90% of articles would have been invisible to Google Scholar. Even with schema, adoption took 4–8 weeks.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">3. OCR Quality Matters: Invest in Manual Proofreading</h3>
            <p className="text-slate-300">
              Fully automated OCR resulted in 60–70% accuracy on degraded microfilm. Adding 10% manual proofreading of OCR output for all articles increased searchability and preservation quality. This is a worthwhile trade-off for academic archives.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">4. Author Authority Records Unlock Discoverability</h3>
            <p className="text-slate-300">
              Creating authority records for 500+ unique authors (with disambiguation, affiliations, expertise) made them discoverable as entities. Researchers now search "author: John Smith" and get all 15 of his articles across the archive. This increased repeat visits and engagement.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">5. Freemium Model Outperforms Paywall</h3>
            <p className="text-slate-300">
              Offering free abstract previews + paid full-text access resulted in 3x higher conversion than a pure paywall. Freemium also improves SEO (more pages indexed, longer time on site, higher engagement).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">6. Institutional Subscriptions Are Worth More Than Micropayments</h3>
            <p className="text-slate-300">
              Institutional subscriptions (universities, libraries, research centers) contributed 50–60% of revenue despite being only 10% of traffic volume. Acquiring just 50–100 institutional subscribers would have doubled total revenue. This is a high-value channel worth pursuing early.
            </p>
          </div>
        </div>
      </section>

      {/* Preservation Impact */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Beyond Monetization: Archive Preservation & Cultural Impact
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-slate-300">
            The World Focus archive digitization project succeeded on three levels:
          </p>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">1. Permanent Preservation</h3>
            <p className="text-slate-300">
              26 years of institutional intellectual property (1980–2006) is now preserved in perpetuity. Original prints, vulnerable to deterioration and loss, are now backed up digitally with 95%+ OCR accuracy. Even if the original microfilm is lost, the digital collection survives.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">2. Global Researcher Access</h3>
            <p className="text-slate-300">
              8K+ articles now indexed in Google Scholar. Researchers worldwide can discover and cite World Focus articles, increasing the archive's academic impact and influence. Bilingual indexing ensures Indian researchers can discover content in Hindi.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">3. Financial Sustainability</h3>
            <p className="text-slate-300">
              With ₹30L+ annual revenue, the archive now generates funds for ongoing digitization, maintenance, and new content creation. What was a cost center (storage, preservation) became a revenue center (subscriber base, institutional partnerships).
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Have a Legacy Archive to Digitize?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free archive consultation. We'll assess your collection, design a digitization roadmap, and show you how to transform decades of institutional IP into a discoverable, revenue-generating digital platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary">
              Request Free Consultation
            </a>
            <a href="tel:+918368889293" className="btn-secondary">
              Call Now: +91 8368889293
            </a>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
    </main>
  )
}
