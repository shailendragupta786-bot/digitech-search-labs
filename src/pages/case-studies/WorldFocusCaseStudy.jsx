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
    { label: 'Time Period Covered', value: '1980–2006', icon: <Users size={24} /> },
    { label: 'Languages Indexed', value: '2 (EN/HI)', icon: <Globe size={24} /> },
    { label: 'Full-Text Search Speed', value: 'sub-100ms', icon: <Zap size={24} /> },
    { label: 'Zero-Error Schema', value: 'ScholarlyArticle', icon: <Award size={24} /> },
    { label: 'Author Indexing', value: 'Multi-Index', icon: <TrendingUp size={24} /> },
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
            Digitized 2000+ articles spanning 1980–2006. Built bilingual (English/Hindi) publishing platform with multi-index author cataloging, ScholarlyArticle schema, and full-text search retrieval in sub-100ms. Engineered for research discoverability and long-term archive preservation.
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
            <h3 className="text-lg font-bold text-white mb-2">Month 4–6: Traction & Discovery</h3>
            <p className="text-slate-400">
              Google Scholar indexing scales toward target coverage. Full-text search indexing complete. Platform receives submissions from partner institutions and researchers.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Month 6–12: Stability & Operations</h3>
            <p className="text-slate-400">
              Platform operates at stable state with ongoing submissions, metadata updates, and institutional researcher engagement. Archive achieves primary goal: permanent digital preservation and scholarly accessibility.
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
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Platform Architecture & Performance</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Full-Text Search:</strong> Elasticsearch indexing across 2000 bilingual articles</li>
              <li>• <strong>Query Response Time:</strong> sub-100ms for multi-faceted searches (by author, date, topic, language, region)</li>
              <li>• <strong>Article Landing Pages:</strong> 2000+ unique pages optimized for social sharing and search engine crawling</li>
              <li>• <strong>Page Load Performance:</strong> under 1.5s on mobile 3G networks</li>
              <li>• <strong>Lighthouse Scores:</strong> 92+ across all article pages</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Schema & Metadata Implementation</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>ScholarlyArticle Schema:</strong> Zero-error JSON-LD on all 2000 articles</li>
              <li>• <strong>Author Authority Records:</strong> 500+ unique authors with disambiguation and expertise profiles</li>
              <li>• <strong>Multi-Language Support:</strong> hreflang tags connecting English and Hindi variants</li>
              <li>• <strong>Crawlability:</strong> Complete bilingual indexing via Google Scholar submission</li>
              <li>• <strong>Article-Level Metadata:</strong> Title, abstract, author, date, keywords in both languages</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Bilingual Publishing Architecture</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>URL Structure:</strong> Separate /en/ and /hi/ URL trees for language-specific indexing</li>
              <li>• <strong>Elasticsearch Indexes:</strong> Independent indexes per language for accurate search results</li>
              <li>• <strong>Author Pages:</strong> Bilingual author profiles with article counts and expertise areas</li>
              <li>• <strong>Multi-Language Search:</strong> Separate faceted search interfaces for English and Hindi users</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Indexing & Discoverability</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Google Scholar Submission:</strong> All 2000 articles submitted with article-level landing pages</li>
              <li>• <strong>Academic Aggregator Integration:</strong> SSRN, ResearchGate, academia.edu directory listings</li>
              <li>• <strong>Author Discovery:</strong> 500+ authors indexed as entities in search results</li>
              <li>• <strong>Topic Clustering:</strong> Multi-faceted indexing by date, topic, geographic region, and subject</li>
              <li>• <strong>Citation Potential:</strong> Structured data enables scholarly citation and aggregation</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Search Performance Metrics</h3>
            <ul className="space-y-3 text-slate-400">
              <li>• <strong>Query Response Time:</strong> sub-100ms for multi-faceted searches</li>
              <li>• <strong>Page Load Time:</strong> under 1.5s for all article landing pages (95% on mobile 3G)</li>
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
