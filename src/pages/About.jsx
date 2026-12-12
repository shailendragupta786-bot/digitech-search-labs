import { useEffect } from 'react'
import { Building2, Users, Zap, Trophy, ArrowRight } from 'lucide-react'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import { updatePageMetadata, pageMetadata } from '../utils/seo'

export default function About() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.about.title, pageMetadata.about.description)
  }, [])

  return (
    <main className="bg-slate-950">
      {/* Hero */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Digitech Search Labs
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            24+ years of enterprise IT infrastructure expertise. Transitioning into search and AI visibility engineering for medical clinics, local services, and institutional archives.
          </p>
        </div>
      </section>

      {/* Company History */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Our Story: From Enterprise IT to Search Visibility
          </h2>

          <div className="space-y-10">
            <div className="border-l-4 border-emerald-500 pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">1997: Digitech Computers Founded</h3>
              <p className="text-slate-300 mb-4">
                Founded by <strong>Shailendra Gupta</strong> in Shakarpur, Delhi-110092, Digitech Computers established itself as a trusted partner for enterprise IT infrastructure in East Delhi and NCR. For over two decades, we built:
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• Corporate network infrastructure (LAN, WAN, VPN)</li>
                <li>• Server and data center solutions</li>
                <li>• IT support and system administration for 50+ businesses</li>
                <li>• Security and compliance (ISO 27001, HIPAA for clinics)</li>
              </ul>
              <p className="text-slate-300 mt-4">
                The foundation was engineering excellence and deep systems thinking.
              </p>
            </div>

            <div className="border-l-4 border-emerald-500 pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">2020: Recognition of Market Shift</h3>
              <p className="text-slate-300 mb-4">
                As cloud and managed services matured, we recognized that our existing clients—clinics, service businesses, and institutions—faced a new challenge: <strong>digital visibility and discovery</strong>.
              </p>
              <p className="text-slate-300 mb-4">
                While we were building secure infrastructure, our clinic clients were invisible in Google Maps. Archives were digitally lost. Businesses struggled to get recommended by AI search engines. We saw an opportunity to apply our systems engineering expertise to solve these problems.
              </p>
            </div>

            <div className="border-l-4 border-emerald-500 pl-6">
              <h3 className="text-2xl font-bold text-white mb-4">2026: Digitech Search Labs Launched</h3>
              <p className="text-slate-300 mb-4">
                Building on 1997–2021 Digitech Computers legacy in Delhi-NCR, we launch <strong>Digitech Search Labs</strong> as a specialized unit focused on:
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• Medical Clinic SEO & Google Maps 3-Pack dominance</li>
                <li>• Local service business visibility (plumbers, electricians, painters across Delhi-NCR)</li>
                <li>• Archive digitization and bilingual scholarly publishing</li>
                <li>• Generative Engine Optimization (ChatGPT, Perplexity, Google AI visibility)</li>
              </ul>
              <p className="text-slate-300 mt-4">
                Our systems engineering background ensures we apply the same rigor to SEO:
              </p>
              <ul className="space-y-2 text-slate-400 mt-2">
                <li>• Zero-error schema implementation (we validate every line of JSON-LD)</li>
                <li>• Sub-second page speed optimization (sub-500ms LCP targets)</li>
                <li>• Meticulous measurement and monitoring (every metric tracked, every change tested)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Leadership: Shailendra Gupta
        </h2>

        <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-white">SG</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Shailendra Gupta</h3>
              <p className="text-emerald-500 font-semibold mb-4">Founder & Systems Engineer</p>
              <p className="text-slate-300 mb-4">
                24+ years building enterprise IT infrastructure for businesses across Delhi-NCR. Systems engineer at heart—obsessed with measurement, reliability, and zero-error implementations.
              </p>
              <p className="text-slate-300 mb-4">
                <strong>Expertise:</strong>
              </p>
              <ul className="space-y-2 text-slate-400">
                <li>• Enterprise network design and security (Cisco, Juniper, Palo Alto)</li>
                <li>• Data center infrastructure and virtualization (VMware, Hyper-V)</li>
                <li>• Systems monitoring and observability (Prometheus, Grafana, ELK)</li>
                <li>• Full-stack SEO with engineering rigor (schema, speed, signals)</li>
              </ul>
              <p className="text-slate-300 mt-4">
                <strong>Philosophy:</strong> "Engineer your SEO like you engineer infrastructure. Measure everything. Eliminate error. Iterate based on data."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Why We're Different: Engineering Approach to SEO
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-emerald-500 mb-4">
              <Building2 size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Systems Thinking</h3>
            <p className="text-slate-400">
              We don't treat SEO as separate from web infrastructure. Performance, schema, mobile optimization, and local signals are interconnected systems. We optimize holistically.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-emerald-500 mb-4">
              <Zap size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Zero-Error Obsession</h3>
            <p className="text-slate-400">
              Every schema we write passes Google's validator with zero warnings. Every metric is tracked. Every change is measured. We inherit this from 24 years of enterprise reliability culture.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-emerald-500 mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Long-Term Partnerships</h3>
            <p className="text-slate-400">
              We're not chasing quick wins. Our clients (many inherited from Digitech Computers' 24-year history) stay with us for years. We care about sustainable growth and ongoing optimization.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-emerald-500 mb-4">
              <Trophy size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Measurable Results</h3>
            <p className="text-slate-400">
              Every engagement includes baseline audit, 90-day roadmap, monthly reporting dashboards, and revenue impact tracking. If we can't measure it, we don't optimize for it.
            </p>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Our Four Core Verticals
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              title: 'Medical Clinic SEO',
              description: 'Google Maps 3-Pack dominance for doctors and clinics. Zero-error Medical Business schema, sub-second mobile speed, WhatsApp patient inquiries.',
              link: '/services/medical-clinic-seo'
            },
            {
              title: 'Google Maps 3-Pack',
              description: 'Local service business visibility across Delhi-NCR. Citation harmonization, NAP cleanup, review management, radius expansion.',
              link: '/services/google-maps-3-pack-seo'
            },
            {
              title: 'Archive Digitization',
              description: 'Transform institutional and journal archives into bilingual (EN/HI) publishing platforms. ScholarlyArticle indexing, author discovery, monetization.',
              link: '/services/archive-digitization-publishing-seo'
            },
            {
              title: 'Generative Engine Optimization',
              description: 'Get recommended by ChatGPT, Perplexity, and Google AI Overviews. Topical authority building and semantic SEO for AI search.',
              link: '/services/generative-engine-optimization'
            }
          ].map((service, idx) => (
            <a key={idx} href={service.link} className="group bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all">
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-emerald-500 transition-colors">{service.title}</h3>
              <p className="text-slate-400 mb-4">{service.description}</p>
              <div className="flex items-center gap-2 text-emerald-500">
                <span className="text-sm font-semibold">Learn more</span>
                <ArrowRight size={16} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Our Values
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-2">Engineering Rigor</h3>
            <p className="text-slate-300">
              We approach SEO with the same precision as infrastructure engineering. Schema is code. Mistakes are audited. Every optimization is hypothesis-tested.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-2">Transparency</h3>
            <p className="text-slate-300">
              You see monthly reports, dashboard access, and clear revenue attribution. No black-box SEO. If we made a change, we show you the data.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-2">Long-Term Thinking</h3>
            <p className="text-slate-300">
              Sustainable growth, not quick spikes. We build authority over months and years. Our clients are with us for the long run.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-2">Specialist Focus</h3>
            <p className="text-slate-300">
              We specialize in medical, local, and scholarly niches. Deep domain knowledge beats generalist speed. We know medical schema inside-out. We know archive digitization workflows. We know local 3-Pack mechanics.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free consultation. We'll audit your current visibility, identify opportunities, and design a custom strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary">
              Request Consultation
            </a>
            <a href="tel:+918368889293" className="btn-secondary">
              Call: +91 8368889293
            </a>
          </div>
        </div>
      </section>

      <FloatingWhatsApp />
    </main>
  )
}
