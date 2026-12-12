import { useEffect } from 'react'
import { Sparkles, Brain, Zap, Target, TrendingUp, Shield } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import AuditForm from '../../components/AuditForm'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function GenerativeEngineOptimization() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.generativeEngineOptimization.title, pageMetadata.generativeEngineOptimization.description)
  }, [])

  const benefits = [
    {
      icon: <Sparkles size={24} />,
      title: 'ChatGPT Recommendations',
      description: 'Get recommended by ChatGPT when users ask about your service category or brand name.'
    },
    {
      icon: <Brain size={24} />,
      title: 'Perplexity Integration',
      description: 'Appear in Perplexity AI answers with citations and direct links to your pages.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Google AI Overviews',
      description: 'Get featured in Google Search\'s AI-generated summaries with sitelinks and attribution.'
    },
    {
      icon: <Target size={24} />,
      title: 'AI Search Authority',
      description: 'Build topical authority that AI models recognize and cite as a primary source.'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Semantic SEO',
      description: 'Structure content for semantic understanding by LLMs, moving beyond keyword matching.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Brand Safety',
      description: 'Ensure AI models cite your brand accurately and prevent competitors from hijacking your recommendations.'
    }
  ]

  const faqs = [
    {
      q: 'How do I get recommended by ChatGPT?',
      a: 'ChatGPT learns from training data (web content through mid-2024). We ensure your content is discoverable, authoritative, and cited in relevant sources. When users ask ChatGPT about your service, it cites sources from its training corpus. We optimize your content, build topical authority through clustering, and earn citations from industry publications.'
    },
    {
      q: 'Can you guarantee ChatGPT/Perplexity recommendations?',
      a: 'No. AI models are black-box. But we can significantly increase the likelihood through topical authority, semantic markup, and citation-worthy content. We optimize for factors we know AI models value: accuracy, recency, credibility signals (citations, reviews, schema markup).'
    },
    {
      q: 'How fast do we see AI search results?',
      a: 'Perplexity citations: 2–8 weeks after content goes live. Google AI Overviews: 2–12 weeks. ChatGPT: Depends on retraining cycles (slower; your content may appear after major updates). Early wins come from Perplexity, then Google AI Overviews, then ChatGPT.'
    },
    {
      q: 'Do Google AI Overviews cannibalize our traffic?',
      a: 'Not consistently. AI Overviews that cite your site drive direct clicks. Early data shows 5–15% traffic increase for cited sites. However, some queries may hide traditional links. We optimize for both traditional rankings and AI citations.'
    },
    {
      q: 'How do you measure GEO success?',
      a: 'We track: AI search impressions (Perplexity/Google) via API, citation volume, traffic from AI platforms, keyword rankings in traditional search, and topical authority metrics (content clustering, E-E-A-T signals).'
    },
    {
      q: 'What\'s the content strategy for GEO?',
      a: 'We build content clusters: pillar pages (comprehensive guides), cluster pages (deep dives on subtopics), and landing pages (specific problems). Content is 2000–5000+ words, includes original research/data, cites authoritative sources, and uses semantic markup (FAQ, HowTo, SchemaMarkup). Goal: AI models view your site as the primary source.'
    }
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero Section */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Generative Engine Optimization (GEO): AI Search Visibility
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Get recommended by ChatGPT, Perplexity, and Google AI Overviews. We optimize your content for semantic understanding by large language models, ensuring your brand and clinic appear as a primary source when users ask AI assistants about your service category.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary text-center">
              Request GEO Strategy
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
          AI Search: The Next Frontier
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

      {/* AI Search Platforms */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          AI Search Platforms We Optimize For
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* ChatGPT */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">ChatGPT</h3>
            <p className="text-slate-400 mb-4">
              OpenAI's conversational AI trained on web content through mid-2024. Users ask questions and ChatGPT cites sources from its training data.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <p><strong className="text-emerald-500">Our Strategy:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Build topical authority across service categories</li>
                <li>Earn citations from industry publications</li>
                <li>Create content ChatGPT deems authoritative</li>
                <li>Wait for model retraining (slower updates)</li>
              </ul>
            </div>
          </div>

          {/* Perplexity */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">Perplexity AI</h3>
            <p className="text-slate-400 mb-4">
              Real-time search engine powered by LLMs. Crawls the web daily, cites sources in every answer. Fastest AI search to adopt brand visibility.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <p><strong className="text-emerald-500">Our Strategy:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Optimized content for recent, relevant sources</li>
                <li>Fast-loading pages with clear topic focus</li>
                <li>SchemaMarkup for AI crawlers</li>
                <li>Results in 2–8 weeks typically</li>
              </ul>
            </div>
          </div>

          {/* Google AI Overviews */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-3">Google AI Overviews</h3>
            <p className="text-slate-400 mb-4">
              Google's generative search results. Summarizes content and cites sources in a panel above traditional organic links.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <p><strong className="text-emerald-500">Our Strategy:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Rank #1–3 in traditional organic results</li>
                <li>Content that Google can safely cite/excerpt</li>
                <li>Clear topic structure and FAQ sections</li>
                <li>Results in 2–12 weeks post-ranking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GEO Strategy */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Our 5-Phase Generative Engine Optimization Strategy
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 1: AI Search Audit (Week 1–2)</h3>
            <p className="text-slate-400">
              We analyze your brand visibility in ChatGPT, Perplexity, and Google AI. We check if you're cited, what competitors appear, and which queries position you as an authority. We identify gaps in topical coverage and citation opportunities.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 2: Topical Authority Mapping (Week 2–4)</h3>
            <p className="text-slate-400">
              We design a content cluster strategy. Each service/product gets a pillar page (comprehensive, 3000–5000 words) and 5–10 cluster pages (deep dives). Every page is cross-linked and uses semantic markup to signal topical depth to AI models.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 3: Semantic Content Creation (Week 4–12)</h3>
            <p className="text-slate-400">
              We create content LLMs recognize as authoritative: original research/data, structured answers to common questions, citations to industry sources, and clear section hierarchies. Each piece optimizes for semantic meaning, not just keywords.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 4: Traditional SEO + SchemaMarkup (Week 8–14)</h3>
            <p className="text-slate-400">
              Rank in traditional organic search first. We implement FAQ, HowTo, Article schema, and Entity markup so Google understands your content. This positions you for both traditional and AI search results.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 5: Citation & Authority Building (Week 12+, Ongoing)</h3>
            <p className="text-slate-400">
              We earn citations from industry publications, contribute guest posts to authority sites, and build backlinks. Each citation reinforces your brand as a source AI models should recommend.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Dive */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Semantic SEO for AI Models
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Content Cluster Architecture</h3>
            <p className="text-slate-300 mb-4">
              Instead of single-page-per-keyword, we build topic clusters:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Pillar Page:</strong> Comprehensive 3000–5000 word guide on topic (e.g., "Complete Guide to Medical Clinic SEO")</li>
              <li>• <strong>Cluster Pages:</strong> 1500–2500 words per subtopic (e.g., "Google Maps 3-Pack Strategy", "Medical Schema Markup", "Local Citations")</li>
              <li>• <strong>Internal Linking:</strong> Pillar links to all clusters; clusters link to pillar and related clusters</li>
              <li>• <strong>Schema Markup:</strong> FAQSchema connects pillar Q&As; ArticleSchema on each cluster page</li>
              <li>• <strong>Result:</strong> AI models see you as an expert across the entire topic</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">E-E-A-T Signals for AI Trust</h3>
            <p className="text-slate-300 mb-4">
              AI models evaluate Experience, Expertise, Authoritativeness, and Trustworthiness:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Experience:</strong> Author bios with credentials, years in industry, case studies</li>
              <li>• <strong>Expertise:</strong> Cited industry sources, original research/data, technical accuracy</li>
              <li>• <strong>Authoritativeness:</strong> Backlinks from industry publications, awards, media mentions</li>
              <li>• <strong>Trustworthiness:</strong> SSL certificate, privacy policy, transparent contact info, reviews</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Schema Markup for LLM Understanding</h3>
            <p className="text-slate-300 mb-4">
              Structured data helps AI models extract meaning:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Article/SchemaMarkup:</strong> Author, date, topic, category</li>
              <li>• <strong>FAQSchema:</strong> Structured Q&As for LLM training</li>
              <li>• <strong>HowToSchema:</strong> Step-by-step guides for procedural questions</li>
              <li>• <strong>Organization:</strong> Business contact, social profiles, mission</li>
              <li>• <strong>LocalBusiness/MedicalBusiness:</strong> Industry-specific entity data</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Recency & Freshness for Real-Time AI</h3>
            <p className="text-slate-300 mb-4">
              Perplexity values fresh content. We ensure discoverability:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Regular content updates (monthly or quarterly) with new data/insights</li>
              <li>• Fast page load speeds (sub-2s) for Perplexity's real-time crawl</li>
              <li>• Sitemap and RSS feed for rapid crawl discovery</li>
              <li>• datePublished and dateModified schema tags</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Citation Strategy for AI Models</h3>
            <p className="text-slate-300 mb-4">
              Citations from your content build topical authority:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Link to 2–5 authoritative sources per page (industry publications, research)</li>
              <li>• AI models see you as curating and extending established knowledge</li>
              <li>• Earn inbound citations from industry blogs, news sites, universities</li>
              <li>• Each citation strengthens "this is a trusted source" signal</li>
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
            Ready to Become an AI-Recommended Authority?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free GEO audit. We'll analyze your brand visibility in ChatGPT, Perplexity, and Google AI, then design a custom content and authority-building strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary">
              Request Free Audit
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
