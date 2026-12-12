import { useEffect } from 'react'
import { updatePageMeta } from '../utils/seo'

export default function About() {
  useEffect(() => {
    updatePageMeta('about')
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-6 text-blue-600">About Digitech Search Labs</h1>
      <p className="text-xl text-slate-700 mb-12">
        Advanced SEO infrastructure for a changing search landscape.
      </p>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
        <p className="text-slate-700 mb-4">
          Digitech Search Labs is a specialized SEO and search infrastructure company founded in 2026. We focus on solving complex search discovery problems for healthcare providers, digital archives, and organizations building for the next generation of search engines.
        </p>
        <p className="text-slate-700">
          We're not a traditional agency. We're technical specialists who understand how search engines work—from Google's ranking algorithms to how generative AI systems consume and prioritize content.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Specializations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Medical SEO</h3>
            <p className="text-slate-700">
              We understand the unique challenges healthcare providers face. We specialize in E-E-A-T optimization, local medical search, and helping clinics, practitioners, and health organizations achieve search visibility.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Archive & Semantic SEO</h3>
            <p className="text-slate-700">
              We transform hidden knowledge repositories into discoverable platforms. Our expertise in full-text indexing, semantic markup, and scholarly integration makes large-scale content visible to search engines and researchers.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Generative Search Optimization</h3>
            <p className="text-slate-700">
              We prepare your content for the future of search. As ChatGPT, Perplexity, and other AI systems reshape how people find information, we ensure your content is discoverable and prioritized.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Local Search Excellence</h3>
            <p className="text-slate-700">
              We dominate the Google Local Pack. Our strategies ensure your business ranks in the top 3 local positions for high-intent searches in your area.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Why We're Different</h2>
        <ul className="space-y-4 text-slate-700 text-lg">
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-4">✓</span>
            <span><strong>Technical Depth:</strong> We don't just implement tactics. We understand the infrastructure, algorithms, and systems behind search discovery.</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-4">✓</span>
            <span><strong>Specialization:</strong> We focus on specific domains where we have deep expertise, not generic SEO for all industries.</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-4">✓</span>
            <span><strong>Future-Ready:</strong> We prepare your content for today's search engines and tomorrow's AI systems.</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-4">✓</span>
            <span><strong>Ethical Approach:</strong> We optimize based on E-E-A-T principles, factual accuracy, and long-term sustainable results—not shortcuts or manipulation.</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-4">✓</span>
            <span><strong>Transparent Partnerships:</strong> We work collaboratively with our clients, explaining our strategies and ensuring alignment with business goals.</span>
          </li>
        </ul>
      </section>

      <section className="mb-12 bg-gradient-to-r from-blue-50 to-slate-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
        <div className="space-y-4 text-slate-700">
          <p>
            Search is fundamental infrastructure for knowledge discovery. When done right, SEO isn't manipulation—it's accessibility. It's making sure the right information reaches the right people at the right time.
          </p>
          <p>
            We believe in:
          </p>
          <ul className="space-y-2 ml-4">
            <li>• Making valuable content discoverable</li>
            <li>• Respecting search engine guidelines and algorithms</li>
            <li>• Prioritizing user value over rankings</li>
            <li>• Building sustainable, long-term results</li>
            <li>• Transparency in methodology and results</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">The Future of Search</h2>
        <p className="text-slate-700 mb-4">
          Search is evolving. The future includes:
        </p>
        <ul className="text-slate-700 space-y-2 mb-6">
          <li>• Generative AI systems that create answers from multiple sources</li>
          <li>• Semantic understanding of knowledge and meaning</li>
          <li>• Voice and conversational search at scale</li>
          <li>• Attribution and citation as currency</li>
          <li>• Personalization based on user context and preferences</li>
        </ul>
        <p className="text-slate-700">
          We're preparing your organization for this future. When others are still optimizing for yesterday's search engines, we're making sure you're visible in tomorrow's.
        </p>
      </section>

      <section className="bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>
        <p className="text-slate-700 mb-6">
          If you're serious about search discovery, have a specialized challenge, or need to prepare for the future of search—let's talk.
        </p>
        <a
          href="mailto:hello@digitechsearchlabs.com?subject=Inquiry%20About%20Digitech%20Search%20Labs"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
        >
          Get in Touch
        </a>
      </section>
    </main>
  )
}
