import { useEffect } from 'react'
import { Map, TrendingUp, Award, Users, Zap, Globe } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import AuditForm from '../../components/AuditForm'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function GoogleMaps3PackSEO() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.googleMaps3PackSEO.title, pageMetadata.googleMaps3PackSEO.description)
  }, [])

  const regions = [
    { name: 'East Delhi', areas: 'Shakarpur, Laxmi Nagar, Preet Vihar, Kasturba Nagar' },
    { name: 'Ghaziabad', areas: 'Vaishali, Indirapuram, Raj Nagar, Vasundhara' },
    { name: 'Noida', areas: 'Sector 62, Sector 137, Greater Noida, Noida City Center' },
    { name: 'West Delhi', areas: 'Dwarka, Palam, Vikas Puri, Mayapuri' },
    { name: 'South Delhi', areas: 'Nehru Place, Kalkaji, Greater Kailash, Faridabad' },
    { name: 'North Delhi', areas: 'Rohini, Pitampura, Paschim Vihar, Narela' }
  ]

  const benefits = [
    {
      icon: <Map size={24} />,
      title: 'Radius Expansion',
      description: 'Expand your catchment from 2km to 5km+ through smart geotargeting and subcity landing pages.'
    },
    {
      icon: <Award size={24} />,
      title: 'Citation Dominance',
      description: 'Audit and optimize citations across all 50+ medical, service, and business directories.'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Review Attribution',
      description: 'Consolidate reviews from Google, Trustpilot, Zomato, Practo into a unified profile.'
    },
    {
      icon: <Users size={24} />,
      title: 'Multi-Location Support',
      description: 'Manage 2–100+ locations with individual GMB profiles, schema, and local citations.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Instant Updates',
      description: 'Real-time GMB posts, Q&A management, attribute updates, and service area edits.'
    },
    {
      icon: <Globe size={24} />,
      title: 'Cross-Border Rank',
      description: 'Appear in adjacent postal codes and neighboring cities through geotargeted content.'
    }
  ]

  const faqs = [
    {
      q: 'How do you expand catchment radius beyond my current service area?',
      a: 'We create geotargeted landing pages for each subcity/postal code (e.g., separate pages for "Laxmi Nagar", "Preet Vihar", "Kasturba Nagar") with area-specific schema and citations. This allows you to rank for broader search intent while serving a larger radius.'
    },
    {
      q: 'What is NAP cleanup and how does it help?',
      a: 'NAP = Name, Address, Phone. Google ranks local businesses based on citation consistency. We audit all 50+ directories, remove duplicates, and harmonize data. Inconsistent NAP signals confusion to Google and lowers your 3-pack rank.'
    },
    {
      q: 'Can you manage reviews from multiple platforms?',
      a: 'Yes. We monitor Google, Trustpilot, Zomato, Practo, Lybrate, and others. We aggregate ratings, flag negative sentiment, and help respond to reviews. Review attribution consolidates these into your Google Business Profile.'
    },
    {
      q: 'How fast do we see 3-pack improvement?',
      a: 'Typically 30–90 days. Quick wins include GMB optimization and citation fixes. Full radius expansion takes 3–6 months as new landing pages gain authority and citations accumulate.'
    },
    {
      q: 'Do you support multi-location businesses?',
      a: 'Yes. We manage individual GMB profiles for each location, ensuring unique schema, local citations, and reviews per branch. Pricing scales with location count.'
    }
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero Section */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Google Maps 3-Pack SEO: Local Dominance Across Delhi-NCR
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Expand your local catchment radius to 5km+. Dominate the Google Maps 3-pack for your city and adjacent postal codes through citation audit, NAP harmonization, review attribution, and smart geotargeting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary text-center">
              Request 3-Pack Audit
            </a>
            <a href="tel:+918368889293" className="btn-secondary text-center">
              Call: +91 8368889293
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Delhi-NCR Regions We Serve
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((region, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h3 className="text-lg font-bold text-emerald-500 mb-2">{region.name}</h3>
              <p className="text-slate-400 text-sm">{region.areas}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Benefits */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Why Service Businesses Choose Us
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
          Our 5-Phase 3-Pack Expansion Strategy
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 1: Maps Audit (Week 1–2)</h3>
            <p className="text-slate-400">
              We analyze your Google Business Profile, verify service area, check review health, and audit competitors in your radius. We identify missing attributes, outdated hours, and citation gaps.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 2: Citation Cleanup & NAP Harmonization (Week 2–6)</h3>
            <p className="text-slate-400">
              We audit 50+ directories, remove duplicate listings, standardize Name/Address/Phone format, and push updates across all platforms. This signals consistency to Google and improves rank signals.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 3: Radius Expansion via Geotargeting (Week 4–12)</h3>
            <p className="text-slate-400">
              We create geotargeted landing pages for each subcity and postal code in your target radius. Each page gets unique schema, local keywords, and citations. This allows you to rank for nearby areas while serving your true service zone.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 4: Review Attribution & Reputation (Ongoing)</h3>
            <p className="text-slate-400">
              We consolidate reviews from Google, Trustpilot, Zomato, Practo into your Google profile, respond strategically, and monitor sentiment. Consistent 4.5+ ratings signal trustworthiness to Google's algorithm.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 5: Multi-Location Scaling (Month 2+)</h3>
            <p className="text-slate-400">
              For chains or service businesses with multiple locations, we implement individual GMB profiles, location-specific schema, and separate local citation strategies for each branch.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Dive */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          3-Pack Optimization Deep Dive
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Citation Strategy: Beyond the Obvious</h3>
            <p className="text-slate-300 mb-4">
              Google ranks businesses based on local citation volume and consistency. We ensure your business appears in:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Tier 1: Google My Business, Apple Maps, Bing Places</li>
              <li>• Tier 2: Industry directories (Practo, Lybrate, Apollo for healthcare; Zomato for restaurants)</li>
              <li>• Tier 3: Aggregators (JustDial, Sulekha, Local.com, Baidu)</li>
              <li>• Manual local directories (Delhi Chamber of Commerce, neighborhood business associations)</li>
              <li>• Schema markup in local news mentions and guest posts</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Radius Expansion: Geotargeting Best Practices</h3>
            <p className="text-slate-300 mb-4">
              We create area-specific landing pages that allow you to rank for nearby postal codes without misleading users:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Each page targets a specific subcity (e.g., "Plumber in Laxmi Nagar", "Plumber in Preet Vihar")</li>
              <li>• LocalBusiness schema includes geo coordinates for each area</li>
              <li>• NAP per page matches the geotargeted postal code</li>
              <li>• Unique content, testimonials, and service descriptions per area</li>
              <li>• Link cluster architecture connects main site to area pages</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Review Consolidation & Sentiment Analysis</h3>
            <p className="text-slate-300 mb-4">
              Reviews are a critical local ranking factor. We manage:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Aggregation from Google, Trustpilot, Zomato, Practo, Lybrate, and others</li>
              <li>• Sentiment analysis flagging negative trends early</li>
              <li>• Response templates for common complaint types</li>
              <li>• Monthly reporting on rating trends and competitive benchmarking</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Multi-Location GMB Management</h3>
            <p className="text-slate-300 mb-4">
              For businesses with 2–100+ locations:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Individual GMB profiles for each location with unique schema</li>
              <li>• Separate local citation campaigns per branch</li>
              <li>• Parent organization schema linking all locations</li>
              <li>• Bulk post scheduling and Q&A management across all profiles</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Frequently Asked Questions
        </h2>

        <div className="max-w-2xl mx-auto space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-6">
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
            Ready to Expand Your 3-Pack Reach?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free 3-Pack audit. We'll analyze your current profile, citations, reviews, and competitive landscape.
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
