import { useEffect } from 'react'
import { BookOpen, Globe, Zap, Users, FileText, Award } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import AuditForm from '../../components/AuditForm'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function ArchiveDigitizationSEO() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.archiveDigitizationSEO.title, pageMetadata.archiveDigitizationSEO.description)
  }, [])

  const benefits = [
    {
      icon: <BookOpen size={24} />,
      title: 'Archive to Web Platform',
      description: 'Convert decades of legacy print, PDF, and microfilm archives into fast, searchable digital platforms.'
    },
    {
      icon: <Globe size={24} />,
      title: 'Bilingual Publishing',
      description: 'Hindi & English article indexing, automatic abstracts, and granular author-level access for discoverability.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Sub-Second Search',
      description: 'Full-text search across 10,000+ articles with Elasticsearch, returning results in sub-100ms.'
    },
    {
      icon: <Users size={24} />,
      title: 'Individual Article Monetization',
      description: 'Each article gets its own landing page with structured data, Open Graph tags, and revenue potential.'
    },
    {
      icon: <FileText size={24} />,
      title: 'ScholarlyArticle Schema',
      description: 'Zero-error JSON-LD schema for academic indexing by Google Scholar, article aggregators, and AI search.'
    },
    {
      icon: <Award size={24} />,
      title: 'Multi-Index Catalog',
      description: 'Index by author, issue date, topic, geographic region, language, and custom taxonomies for discoverability.'
    }
  ]

  const faqs = [
    {
      q: 'What file formats do you accept for archive digitization?',
      a: 'We accept print originals (we arrange scanning), PDFs, images (TIFF, JPEG), microfilm, and digital archives in any format. We handle OCR, quality assurance, and format standardization.'
    },
    {
      q: 'How long does it take to digitize and publish a 10,000-article archive?',
      a: 'Typically 8–16 weeks depending on file quality and metadata complexity. Scanning + OCR takes 4–8 weeks, metadata enrichment 2–4 weeks, platform setup 1–2 weeks, SEO launch 1 week.'
    },
    {
      q: 'Can you handle multiple languages (Hindi and English)?',
      a: 'Yes. We set up language-specific URLs (/en/ vs /hi/), implement hreflang tags, and create separate ScholarlyArticle schema per language. Each language gets its own search index and author pages.'
    },
    {
      q: 'How do you monetize individual articles?',
      a: 'Each article gets its own landing page with Open Graph metadata, featured image, and PayPal/Stripe integration for micropayments. Articles can also be bundled into issues or collections with subscription access.'
    },
    {
      q: 'Will archived articles index in Google Scholar?',
      a: 'Yes. ScholarlyArticle schema, article-level metadata, and fast HTTP/2 delivery help articles rank in Google Scholar. We also submit to academic aggregators like SSRN, ResearchGate, and academia.edu.'
    },
    {
      q: 'What if our archives have OCR errors or incomplete metadata?',
      a: 'We handle OCR cleanup using AI + manual proofreading for critical sections. Missing metadata gets researched via author lookups, library catalogs, and manual indexing. Quality varies by archive quality.'
    }
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero Section */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Archive Digitization & Bilingual Scholarly Publishing
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Transform decades of institutional, journal, and legacy archives into fast, searchable, bilingual (Hindi & English) platforms. Individual article landing pages with ScholarlyArticle schema, author indexing, abstract previews, and granular access maximize discoverability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary text-center">
              Request Archive Consultation
            </a>
            <a href="tel:+918368889293" className="btn-secondary text-center">
              Call: +91 8368889293
            </a>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Why Archives Choose Our Platform
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-emerald-500 transition-colors">
              <div className="text-emerald-500 mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-slate-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Our 6-Phase Digitization & Publishing Process
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 1: Archive Assessment (Week 1–2)</h3>
            <p className="text-slate-400">
              We catalog your archives, assess file formats/quality, estimate OCR complexity, and define metadata structure. We identify what's ready for digitization and what needs pre-processing.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 2: Scanning & OCR (Week 2–10, parallel with Phase 3)</h3>
            <p className="text-slate-400">
              We arrange professional scanning of print/microfilm originals, perform optical character recognition with AI + manual proofreading, and generate high-quality digital files (PDF, TIFF, JPG). Quality targets: 95%+ OCR accuracy.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 3: Metadata Enrichment (Week 3–10)</h3>
            <p className="text-slate-400">
              We extract/research metadata: author names, publication dates, article titles, abstracts, topics, geographic regions. We standardize formats, create authority records for authors, and structure data for bilingual indexing (English + Hindi translations).
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 4: Platform Build & Integration (Week 6–10)</h3>
            <p className="text-slate-400">
              We set up your digital publishing platform with bilingual support, Elasticsearch full-text search, author/topic/date indexing, ScholarlyArticle schema, and monetization hooks (PayPal/Stripe). Responsive design optimized for 100+ article-level pages.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 5: SEO & Discovery Setup (Week 9–11)</h3>
            <p className="text-slate-400">
              We implement ScholarlyArticle + BreadcrumbList JSON-LD per article, set up Open Graph for social sharing, create sitemaps for 10,000+ articles, configure Google Scholar integration, and submit to academic aggregators.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 6: Launch & Ongoing Support (Week 11–12+)</h3>
            <p className="text-slate-400">
              We launch the platform, monitor search indexing, optimize Core Web Vitals for 10,000+ pages, track author/article performance, and provide ongoing support for new submissions, metadata updates, and monetization management.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Dive */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Archive Digitization & SEO Deep Dive
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Bilingual Publishing Architecture</h3>
            <p className="text-slate-300 mb-4">
              Hindi & English discoverability require parallel indexing:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Separate URL structures: /en/article-1 vs /hi/article-1</li>
              <li>• hreflang tags for search engines to serve correct language version</li>
              <li>• Dual-language ScholarlyArticle schema with language-specific titles/abstracts</li>
              <li>• Separate author pages for each language (/en/author/name vs /hi/author/name)</li>
              <li>• Search indexes per language for instant results in Hindi or English</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">ScholarlyArticle Schema for Indexing</h3>
            <p className="text-slate-300 mb-4">
              Every article gets zero-error JSON-LD schema:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• article title, authors (with authority records), publication date</li>
              <li>• Abstract, keywords, subject categories</li>
              <li>• URL to full-text PDF/HTML, featured image</li>
              <li>• Citation counts (if available), isPartOf (journal/volume/issue)</li>
              <li>• datePublished and dateModified for freshness signals</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Multi-Index Cataloging Strategy</h3>
            <p className="text-slate-300 mb-4">
              Articles index by multiple dimensions for discovery:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Author index: alphabetical, institution affiliation, article count</li>
              <li>• Date index: year/month/issue, timeline views</li>
              <li>• Topic index: Dewey Decimal, custom taxonomy, keyword clusters</li>
              <li>• Geographic index: country, region, city mentions in articles</li>
              <li>• Language index: separate Hindi/English discovery flows</li>
              <li>• Keyword search: full-text Elasticsearch across all fields</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Individual Article Monetization</h3>
            <p className="text-slate-300 mb-4">
              Each article becomes its own revenue source:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Article landing pages with Open Graph, featured images for social sharing</li>
              <li>• Micropayment gates ($0.99–$2.99 per article) via Stripe/PayPal</li>
              <li>• Subscription bundles (monthly/annual access to full archive)</li>
              <li>• Institutional access for universities, libraries, research centers</li>
              <li>• Freemium model: abstract preview + paid full-text access</li>
              <li>• Revenue dashboards per author, article, language, region</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Sub-Second Search Performance</h3>
            <p className="text-slate-300 mb-4">
              Searching 10,000+ bilingual articles in under 100ms:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Elasticsearch indexes optimized for query speed and relevance</li>
              <li>• Redis caching for author, topic, and date facets</li>
              <li>• CDN delivery for article PDFs and featured images globally</li>
              <li>• Server-side pagination for large result sets</li>
              <li>• Analytics tracking: search queries, clicks, article view duration</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Google Scholar Integration</h3>
            <p className="text-slate-300 mb-4">
              Index archived articles in Google Scholar:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Article-level landing pages with /scholar.google.com scrapeable metadata</li>
              <li>• PDF links with proper Content-Type headers</li>
              <li>• Author name authority records for disambiguation</li>
              <li>• Citation metadata for aggregator crawls</li>
              <li>• Manual submission to Google Scholar via their indexing form</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Case Study: World Focus */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          Case Study: World Focus Archive (1980–2006)
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-slate-300">
            <strong>Challenge:</strong> Decades of institutional archives (1980–2006) trapped in PDFs and microfilm, unsearchable and undiscoverable. No revenue from intellectual property. Limited institutional preservation.
          </p>
          
          <p className="text-slate-300">
            <strong>Solution:</strong> Digitized 2,000+ articles, created bilingual (English/Hindi) indexing with author authority records, implemented ScholarlyArticle schema, launched worldfocus.in with full-text search, and monetized via freemium + subscription model.
          </p>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-4">Engineering Outcomes</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• 2000+ articles digitized and indexed (1980–2006 coverage)</li>
              <li>• Bilingual (English/Hindi) architecture with separate language indexes</li>
              <li>• ScholarlyArticle schema on all 2000 articles with zero validation errors</li>
              <li>• Full-text search retrieval in sub-100ms across bilingual corpus</li>
              <li>• 500+ author authority records with disambiguation and expertise profiles</li>
              <li>• Multi-index cataloging (author, date, topic, geographic region, language)</li>
              <li>• Article-level landing pages optimized for research discoverability</li>
              <li>• Permanent digital preservation in future-proof format</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Frequently Asked Questions
        </h2>

        <div className="max-w-2xl mx-auto space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h3 className="text-lg font-bold text-emerald-500 mb-3">{faq.q}</h3>
              <p className="text-slate-300">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Digitize Your Archive?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free archive consultation. We'll assess your collection, estimate timeline/cost, and design a custom digitization and publishing strategy.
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

      <AuditForm />
      <FloatingWhatsApp />
    </main>
  )
}
