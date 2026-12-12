import { useEffect } from 'react'
import { CheckCircle, MapPin, Smartphone, MessageSquare, BarChart3, Shield } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import AuditForm from '../../components/AuditForm'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function MedicalClinicSEO() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.medicalClinicSEO.title, pageMetadata.medicalClinicSEO.description)
  }, [])

  const benefits = [
    {
      icon: <MapPin size={24} />,
      title: 'Google Maps Dominance',
      description: 'Secure top 3-pack placement for high-intent patient searches in your catchment radius.'
    },
    {
      icon: <Smartphone size={24} />,
      title: 'Sub-Second Mobile Speed',
      description: 'Pages load in under 0.5s on 3G. Core Web Vitals: LCP under 2.5s, CLS under 0.1, FID under 100ms.'
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'Direct WhatsApp Integration',
      description: 'Patients inquire and book appointments directly via WhatsApp from search results.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Medical Business Schema',
      description: 'Zero-error MedicalBusiness & Physician JSON-LD schema for trust and visibility.'
    },
    {
      icon: <BarChart3 size={24} />,
      title: 'Citation & NAP Cleanup',
      description: 'Audit and harmonize your Name, Address, Phone across all 50+ medical directories.'
    },
    {
      icon: <CheckCircle size={24} />,
      title: 'Review Attribution',
      description: 'Consolidate reviews from Google, Practo, Lybrate, Apollo, and 1mg into your profile.'
    }
  ]

  const faqs = [
    {
      q: 'How long does it take to rank in the 3-pack?',
      a: 'Typically 60–120 days with correct Medical Business schema, citations, and mobile-first architecture. Faster for new clinics in underserved localities.'
    },
    {
      q: 'Do you manage ongoing reviews and reputation?',
      a: 'Yes. We monitor reviews across Google, Practo, Lybrate, Apollo, and 1mg; flag negative sentiment; and provide response templates to maintain 4.5+ ratings.'
    },
    {
      q: 'Can you help with WhatsApp Business API integration?',
      a: 'Yes. We configure WhatsApp Business API to accept inquiries, send appointment confirmations, and sync with your practice management system.'
    },
    {
      q: 'What if my clinic is in a low-search-volume area?',
      a: 'We expand your catchment radius through geotargeted landing pages for nearby suburbs and adjacent postal codes, capturing overflow demand.'
    },
    {
      q: 'How do you measure success?',
      a: 'Monthly dashboards show 3-pack impressions, clicks, conversion rate, appointment volume, revenue-per-appointment, and Core Web Vitals trending.'
    }
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero Section */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Medical Clinic SEO & Google Maps 3-Pack Dominance
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Get your clinic into the Google Maps 3-pack and drive direct patient inquiries via WhatsApp. We specialize in zero-error Medical Business schema, sub-second mobile speed, and citation audit for doctors and clinics across Delhi-NCR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="mailto:contact@digitechsearchlabs.com" className="btn-primary text-center">
              Request Clinic Audit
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
          Why Clinics Choose Us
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
          Our 4-Phase Clinic Optimization Process
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 1: Medical Profile Audit (Week 1–2)</h3>
            <p className="text-slate-400">
              We audit your Google Business Profile, verify MedicalBusiness & Physician JSON-LD schema, check Core Web Vitals (LCP, CLS, FID), and audit citations across 50+ medical directories. We identify schema errors, citation inconsistencies, and speed bottlenecks.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 2: Technical & Schema Fixes (Week 2–4)</h3>
            <p className="text-slate-400">
              We implement zero-error Medical Business schema, optimize mobile speed (target &lt;0.5s), set up WhatsApp Business integration, and begin citation harmonization (NAP cleanup across directories). Every clinic gets a custom speed audit report.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 3: Review & Reputation Management (Ongoing)</h3>
            <p className="text-slate-400">
              Monthly monitoring of reviews across Google, Practo, Lybrate, Apollo, and 1mg. We flag negative sentiment, provide response templates, and ensure consistent 4.5+ ratings. Review attribution consolidates all platforms into your Google profile.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-2">Phase 4: Expansion & Scaling (Month 2+)</h3>
            <p className="text-slate-400">
              Expand your catchment radius through geotargeted landing pages for nearby suburbs. For multi-location clinics, we implement clinic-specific schema for each branch and run separate local SEO campaigns.
            </p>
          </div>
        </div>
      </section>

      {/* Features Deep-Dive */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Technical Excellence in Medical SEO
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Zero-Error Medical Business Schema</h3>
            <p className="text-slate-300 mb-4">
              Every clinic website gets audit-ready JSON-LD schema that Google validates without warnings:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>MedicalBusiness</strong> type with correct specialties (Dermatology, Orthopedics, etc.)</li>
              <li>• <strong>Physician</strong> sub-schema for each doctor with credentials and expertise</li>
              <li>• <strong>OpeningHours</strong> structured data with accurate appointment windows</li>
              <li>• <strong>Service</strong> schema for each treatment offering (e.g., "Skin Laser Treatment")</li>
              <li>• <strong>AggregateRating</strong> pulling from verified review sources</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Sub-Second Mobile Speed</h3>
            <p className="text-slate-300 mb-4">
              Patients searching on 3G networks get instant results:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>LCP &lt;2.5s</strong>: Largest Contentful Paint rendered by 2.5 seconds</li>
              <li>• <strong>CLS &lt;0.1</strong>: Cumulative Layout Shift under 0.1 (zero visual jank)</li>
              <li>• <strong>FID &lt;100ms</strong>: First Input Delay under 100ms (instant interaction)</li>
              <li>• Image optimization: Next-gen formats (WebP) with responsive srcsets</li>
              <li>• Lazy loading for below-fold content, edge caching via CDN</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">WhatsApp Business Integration</h3>
            <p className="text-slate-300 mb-4">
              Direct patient inquiry channels:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• WhatsApp Business API endpoint from Google Search results and Maps</li>
              <li>• Auto-reply templates for inquiry triage (appointment booking, emergency)</li>
              <li>• Sync with practice management systems (Practo, Cliniko, DrCare)</li>
              <li>• SMS fallback for non-WhatsApp users</li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-emerald-500 mb-4">Citation Audit & NAP Harmonization</h3>
            <p className="text-slate-300 mb-4">
              Google uses Name, Address, Phone consistency to rank medical businesses:
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Audit across 50+ medical directories (Google, Practo, Lybrate, Apollo, 1mg, JustDial, Sulekha, etc.)</li>
              <li>• Identify inconsistencies (different phone formats, old addresses, duplicate listings)</li>
              <li>• Harmonize and update all citations within 30 days</li>
              <li>• Monthly monitoring to catch future mismatches</li>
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
            Ready to Dominate Your Local 3-Pack?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free clinic SEO audit. We'll analyze your Medical Business schema, Core Web Vitals, citations, and competitive landscape.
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
