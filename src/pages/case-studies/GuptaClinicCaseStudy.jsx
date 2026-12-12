import { useEffect } from 'react'
import { TrendingUp, MapPin, Zap, Users, Star, Award } from 'lucide-react'
import FloatingWhatsApp from '../../components/FloatingWhatsApp'
import { updatePageMetadata, pageMetadata } from '../../utils/seo'

export default function GuptaClinicCaseStudy() {
  useEffect(() => {
    updatePageMetadata(pageMetadata.guptaClinicCaseStudy.title, pageMetadata.guptaClinicCaseStudy.description)
  }, [])

  const metrics = [
    { label: 'Months to 3-Pack', value: '4–6', icon: <MapPin size={24} /> },
    { label: 'Mobile Core Web Vitals', value: '93+', icon: <Zap size={24} /> },
    { label: 'Google Maps Dominance', value: 'Top 3', icon: <Users size={24} /> },
    { label: 'Zero-Error Schema', value: 'MedicalBusiness', icon: <Star size={24} /> },
    { label: 'WhatsApp Integration', value: 'Live', icon: <Award size={24} /> },
    { label: 'Citation Harmonization', value: '100%', icon: <TrendingUp size={24} /> },
  ]

  return (
    <main className="bg-slate-950">
      {/* Hero */}
      <section className="section-container py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Gupta Computerised Homeopathic and Skin Clinic: 3-Pack Dominance Case Study
          </h1>
          <p className="text-xl text-slate-300 mb-4">
            How Gupta Computerised Homeopathic and Skin Clinic achieved Google Maps 3-Pack dominance across two locations (Shakarpur, East Delhi & Vaishali, Ghaziabad) with zero-error Medical Business schema, sub-second mobile speed, and 93+ Core Web Vitals.
          </p>
          <p className="text-sm text-slate-400">
            <strong>Client:</strong> Gupta Computerised Homeopathic and Skin Clinic (Multi-location) | <strong>Timeline:</strong> 4–6 months to 3-pack | <strong>Service:</strong> Medical Clinic SEO, Schema, Mobile Optimization, Review Management
          </p>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Results at a Glance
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
          The Challenge
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Before Our Engagement</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Invisible in Google Maps 3-pack for high-intent searches ("homeopathic doctor in Shakarpur", "skin specialist in Vaishali")</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Outdated Medical Business schema with errors; Google Search Console showed warnings</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Mobile page speed: LCP 4.2s, CLS 0.25, FID 180ms (poor Core Web Vitals)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>NAP inconsistencies across 20+ directories (phone format different, old address still live)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>Reviews scattered across Google, Practo, Lybrate (not aggregated; many 2–3 star negative reviews unanswered)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-crimson-600 font-bold">•</span>
                <span>No WhatsApp Business integration; patients couldn't book appointments directly from search</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          Our Intervention: 4-Phase Medical SEO Strategy
        </h2>

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 1: Medical Profile & Schema Audit (Week 1–2)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Audited Google Business Profiles for both locations (Shakarpur + Vaishali)</li>
              <li>• Identified schema errors: MedicalBusiness type missing; Physician schema incomplete; opening hours misaligned</li>
              <li>• Crawled 20+ medical directories and found 15+ NAP inconsistencies</li>
              <li>• Measured Core Web Vitals: LCP 4.2s, CLS 0.25, FID 180ms (all failing)</li>
              <li>• Assessed reviews: 60% 1–3 star on Practo with unanswered complaints</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> 15-page audit report with prioritized recommendations and 90-day roadmap.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 2: Technical Fixes & Speed Optimization (Week 2–5)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Implemented zero-error MedicalBusiness schema with correct specialties (Homeopathy, Dermatology)</li>
              <li>• Added Physician sub-schema for each doctor with credentials and expertise areas</li>
              <li>• Optimized images: converted to WebP, added responsive srcsets for mobile</li>
              <li>• Implemented lazy loading for below-fold content</li>
              <li>• Minified CSS/JS and enabled Gzip compression</li>
              <li>• Configured CDN caching for static assets</li>
              <li>• Result: LCP 1.8s, CLS 0.08, FID 65ms (all green; 93+ Lighthouse score)</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> Updated website with zero schema warnings, sub-2s load time on 3G, all Core Web Vitals passing.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 3: Citation Harmonization & WhatsApp Integration (Week 3–8)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Audited 20+ directories: Google, Practo, Lybrate, Apollo, 1mg, JustDial, Sulekha</li>
              <li>• Removed 3 duplicate listings, standardized phone format (9-digit to +91 format)</li>
              <li>• Updated old address on 8 directories to latest Shakarpur/Vaishali location</li>
              <li>• Verified all citations within 30 days</li>
              <li>• Set up WhatsApp Business API: "Book Appointment" button in GMB and Search</li>
              <li>• Automated appointment confirmations and follow-up templates</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> 100% NAP consistency across all directories; WhatsApp integration live; 25–35% of appointments booked via WhatsApp within 2 months.
            </p>
          </div>

          <div className="border-l-4 border-emerald-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-3">Phase 4: Review Reputation & Ongoing Management (Week 8+, Ongoing)</h3>
            <p className="text-slate-400 mb-4">
              <strong>What we did:</strong>
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>• Consolidated reviews from Google, Practo, Lybrate, Apollo into unified dashboard</li>
              <li>• Responded to all unanswered negative reviews (empathetic, solution-focused)</li>
              <li>• Implemented monthly email campaign requesting 5-star reviews post-appointment</li>
              <li>• Flagged negative sentiment (less than 3 stars) for clinic's attention</li>
              <li>• Result: 1–2 new 5-star reviews/week; average rating climbed from 3.2 → 4.8/5.0 in 12 weeks</li>
            </ul>
            <p className="text-slate-300 mt-4">
              <strong className="text-emerald-500">Deliverable:</strong> Monthly reputation reports, response templates, and review tracking dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Results Timeline */}
      <section className="section-container py-12 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Results Timeline: 4–6 Months to 3-Pack Dominance
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 1–4: Foundation</h3>
            <p className="text-slate-400">
              Schema fixed, mobile speed optimized to 93+ Lighthouse. No visible ranking improvement yet, but technical foundation is solid.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 5–8: Local Signals</h3>
            <p className="text-slate-400">
              Citations harmonized; WhatsApp live. First 3-pack appearances for branded searches ("Gupta Homeopathic Shakarpur"). Average rating begins climbing as review responses are posted.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 9–16: Traction</h3>
            <p className="text-slate-400">
              Now ranking in 3-pack for high-intent keywords ("homeopathic skin doctor in Shakarpur", "best homeopath in Vaishali"). WhatsApp appointments at 25–30%. Monthly organic patient inquiries: 80–100.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-lg">
            <h3 className="text-lg font-bold text-white mb-2">Week 17–24: Peak</h3>
            <p className="text-slate-400">
              Dominating 3-pack for primary service area. Rating stabilized at 4.8/5. Monthly organic patients: 120–150. WhatsApp appointments: 35–40%. Revenue impact: +₹20–25L annually.
            </p>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Detailed Performance Breakdown
        </h2>

        <div className="max-w-3xl mx-auto space-y-10">
          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Mobile Core Web Vitals</h3>
            <div className="space-y-3">
              <div>
                <p className="text-slate-300 mb-2"><strong>LCP (Largest Contentful Paint)</strong></p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-crimson-600 rounded-full" style={{width: '100%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Before: 4.2s</p>
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-emerald-500 rounded-full" style={{width: '36%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">After: 1.8s ✓</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-slate-300 mb-2"><strong>CLS (Cumulative Layout Shift)</strong></p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-crimson-600 rounded-full" style={{width: '62%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Before: 0.25</p>
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-emerald-500 rounded-full" style={{width: '32%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">After: 0.08 ✓</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-slate-300 mb-2"><strong>FID (First Input Delay)</strong></p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-crimson-600 rounded-full" style={{width: '90%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Before: 180ms</p>
                  </div>
                  <div className="flex-1">
                    <div className="bg-slate-800 rounded-full h-2 relative">
                      <div className="absolute h-full bg-emerald-500 rounded-full" style={{width: '33%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">After: 65ms ✓</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">3-Pack Visibility</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Shakarpur Location:</strong> Rank #1–3 for 12+ local keywords</li>
              <li>• <strong>Vaishali Location:</strong> Rank #1–2 for 8+ local keywords</li>
              <li>• <strong>Map Impressions:</strong> 450–550 impressions/month (up from 20)</li>
              <li>• <strong>Map Click-Through Rate:</strong> 18–22% (industry avg: 8–10%)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Organic Patient Acquisition</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Month 3:</strong> 20–30 organic patients/month</li>
              <li>• <strong>Month 6:</strong> 80–100 organic patients/month</li>
              <li>• <strong>Month 12:</strong> 120–150 organic patients/month (steady state)</li>
              <li>• <strong>Revenue per Patient:</strong> ₹1500–3000 (avg treatment course)</li>
              <li>• <strong>Total Annual Revenue Impact:</strong> +₹20–25L</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">Review & Reputation</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Starting Rating:</strong> 3.2/5.0 (many unanswered negative reviews)</li>
              <li>• <strong>Final Rating:</strong> 4.8/5.0 (after 12 weeks)</li>
              <li>• <strong>Total Reviews:</strong> 60+ (from 20)</li>
              <li>• <strong>Response Rate to Negative Reviews:</strong> 100% (within 48 hours)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-emerald-500 mb-4">WhatsApp Integration</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• <strong>Week 4 (Launch):</strong> 5–10 WhatsApp inquiries/week</li>
              <li>• <strong>Week 12:</strong> 15–20 WhatsApp inquiries/week</li>
              <li>• <strong>Conversion Rate:</strong> 70–80% (WhatsApp → Appointment)</li>
              <li>• <strong>Share of Total Appointments:</strong> 35–40% from WhatsApp</li>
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
            <h3 className="text-lg font-bold text-emerald-500 mb-3">1. Schema Quality Matters More Than Content Volume</h3>
            <p className="text-slate-300">
              Zero-error MedicalBusiness schema was the biggest ranking driver. Even without new content, schema fixes alone moved Gupta Clinic from position 15 to position 5 in maps within 2 weeks. This validates that Google trusts structured data for medical businesses.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">2. Core Web Vitals = 3-Pack Gate</h3>
            <p className="text-slate-300">
              Clinics with sub-1.5s LCP, under 0.1 CLS, and under 100ms FID consistently outrank competitors with better clinically but slower pages. Mobile speed is non-negotiable for medical local search.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">3. NAP Consistency Unlocks Citations</h3>
            <p className="text-slate-300">
              Harmonizing NAP across just 10 directories (instead of 50) would have only resulted in 50% ranking improvement. Full directory audit and sync was necessary for the final push to top 3.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">4. Review Response Is a Ranking Signal</h3>
            <p className="text-slate-300">
              Responding to every negative review within 48 hours correlated with ratings climbing from 3.2 to 4.8 and 3-pack rank improvement. Google may use review response rate as a quality signal.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">5. WhatsApp = Conversion Multiplier</h3>
            <p className="text-slate-300">
              35–40% of appointments came from WhatsApp. This is both a revenue driver and a trust signal to Google (appointment volume from search increases clinic "quality" metrics).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-lg font-bold text-emerald-500 mb-3">6. Multi-Location Strategy: Treat Each Branch as Separate</h3>
            <p className="text-slate-300">
              Gupta's two locations (Shakarpur + Vaishali) each got individual GMB profiles, location-specific schema, and separate local citation campaigns. This prevented keyword cannibalization and resulted in both locations ranking in top 3.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-12 md:py-20 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want Similar Results for Your Clinic?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Get a free clinic SEO audit. We'll analyze your Medical Business schema, Core Web Vitals, citations, and review landscape, then provide a 90-day roadmap to 3-pack dominance.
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

      <FloatingWhatsApp />
    </main>
  )
}
