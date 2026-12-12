import { useEffect } from 'react'
import { updatePageMeta } from '../../utils/seo'

export default function GenerativeEngineOptimization() {
  useEffect(() => {
    updatePageMetadata('generativeEngine')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">Generative Search Engine Optimization (GenSEO)</h1>
      <p className="text-xl text-slate-700 mb-12">
        Optimize your content for AI-powered search engines and large language models. Ensure visibility across ChatGPT, Perplexity, and emerging generative search platforms.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">The New Search Landscape</h2>
        <p className="text-slate-700 mb-4">
          Search is evolving. Users increasingly interact with ChatGPT, Perplexity, and other AI-powered assistants instead of traditional search engines. These generative search platforms consume your content differently than Google—and they have different ranking factors, discoverability requirements, and citation mechanisms.
        </p>
        <p className="text-slate-700">
          GenSEO ensures your content is accessible to, indexed by, and prioritized within generative AI systems.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Key GenSEO Strategies</h2>
        <div className="space-y-8">
          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">AI-Discoverable Content Structure</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• llms.txt markup for AI agent indexing</li>
              <li>• Clear content hierarchy and semantic structure</li>
              <li>• Direct, factual, well-sourced information</li>
              <li>• Abstraction and summary sections for quick AI consumption</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">Source Attribution & Citation</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Clear author and publication details</li>
              <li>• Verifiable claims with sources and links</li>
              <li>• Citation formats that AI systems recognize</li>
              <li>• Transparency about data sources and methodology</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">Structured Data & Knowledge Graphs</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Schema.org implementation (Thing, CreativeWork, etc.)</li>
              <li>• Entity relationships and semantic markup</li>
              <li>• Knowledge graph optimization</li>
              <li>• OpenGraph and Twitter Card data</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">Factual Accuracy & Authority</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• E-E-A-T signals (Experience, Expertise, Authoritativeness, Trustworthiness)</li>
              <li>• Expert credentials and credentials markup</li>
              <li>• Fact-checking integration</li>
              <li>• Domain authority and topical authority</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">Multi-Format Content</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• Text-based content optimization</li>
              <li>• Alternative media descriptions for AI indexing</li>
              <li>• Code snippets and implementation examples</li>
              <li>• FAQ and Q&A structured content</li>
            </ul>
          </div>

          <div className="border-l-4 border-purple-600 pl-6">
            <h3 className="text-xl font-bold mb-3 text-purple-600">Platform Integration</h3>
            <ul className="text-slate-700 space-y-2">
              <li>• OpenAI plugin integration</li>
              <li>• Perplexity source optimization</li>
              <li>• Model-specific meta tags</li>
              <li>• Crawlability verification for AI agents</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12 bg-purple-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Why GenSEO Matters Now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-lg text-purple-700 mb-2">Market Shift</h4>
            <p className="text-slate-700">
              Over 50% of users under 30 are exploring generative AI for search and information discovery. This trend is accelerating.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-purple-700 mb-2">Different Rules</h4>
            <p className="text-slate-700">
              AI search doesn't follow Google's ranking factors. Direct content access, freshness, and authority signals carry different weight.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-purple-700 mb-2">Attribution Opportunity</h4>
            <p className="text-slate-700">
              Generative search platforms cite sources. Being cited in AI-generated answers drives traffic and authority.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-purple-700 mb-2">Future-Proofing</h4>
            <p className="text-slate-700">
              The search landscape will only become more AI-driven. Optimizing now puts you ahead of competitors.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Prepare for the Future of Search</h2>
        <p className="text-slate-700 mb-6">
          GenSEO isn't optional—it's essential for content that needs to be found in tomorrow's search ecosystem. Let us help you optimize for both traditional and generative search engines.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=GenSEO%20Inquiry"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Get GenSEO Strategy
        </a>
      </section>
    </main>
  )
}
