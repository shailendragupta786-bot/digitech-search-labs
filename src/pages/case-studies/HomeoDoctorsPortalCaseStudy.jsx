import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Globe, ShieldCheck, Layers, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomeoDoctorsPortalCaseStudy() {
  useEffect(() => {
    document.title = 'HomeoDoctors.in — Pan-India Medical Directory Portal | Digitech Search Labs';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Flagship achievement: Engineering and launching HomeoDoctors.in, a 182-page static Next.js & Prisma pan-India homeopathic physician directory covering 17 cities.'
      );
    }
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: 'HomeoDoctors.in — Pan-India Verified Homeopathic Directory',
    url: 'https://homeodoctors.in',
    author: {
      '@type': 'Organization',
      name: 'Digitech Search Labs',
      url: 'https://digitechsearchlabs.com',
    },
    programmingLanguage: ['TypeScript', 'Next.js', 'Prisma'],
    description:
      'Pan-India verified homeopathic physician directory engineered and maintained by Digitech Search Labs, featuring 182 statically built pages and state council verification APIs.',
  };

  return (
    <article className="bg-slate-950 text-slate-200 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            Major Achievement • Flagship Owned Platform
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            HomeoDoctors.in: Pan-India Verified Homeopathic Directory Portal
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Engineered, deployed, and maintained in-house by Digitech Search Labs as a live demonstration of large-scale programmatic local SEO, structured entity architecture, and modern Next.js production performance.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://homeodoctors.in"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
            >
              Visit Live Portal: HomeoDoctors.in
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/services/medical-clinic-seo"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-200 hover:border-amber-400 hover:text-amber-400 transition"
            >
              Explore Medical Clinic SEO
            </Link>
          </div>
        </header>

        <section className="grid sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-1">
            <div className="text-3xl font-bold text-amber-400">182</div>
            <div className="text-sm text-slate-300">Static Production Pages Built</div>
          </div>
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-1">
            <div className="text-3xl font-bold text-emerald-400">17 Cities</div>
            <div className="text-sm text-slate-300">Pan-India Local Directory Coverage</div>
          </div>
          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-1">
            <div className="text-3xl font-bold text-amber-400">2-Way</div>
            <div className="text-sm text-slate-300">Verified Parent/Sub-Org Schema Graph</div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Engineering Highlights</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <Layers className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Next.js &amp; Prisma Architecture</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Built on Next.js with Prisma ORM and deployed on Vercel edge infrastructure for fast static delivery and scalable database-backed directory routing.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Doctor Verification APIs</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Includes structured practitioner verification workflows aligned with state council registration standards to reinforce healthcare E-E-A-T trust signals.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <Globe className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-bold text-white">Bidirectional Entity Graph</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Linked as an official subOrganization of Digitech Search Labs with reciprocal Organization schema on HomeoDoctors.in so search engines and LLMs verify shared ownership.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <Cpu className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Programmatic Local Directory Pages</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Clean URL hierarchy, structured metadata, and city-level directory architecture engineered to capture high-intent regional healthcare queries across India.
              </p>
            </div>
          </div>
        </section>

        <section className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 space-y-3">
          <h2 className="text-xl font-bold text-white">Why This Matters for Clients</h2>
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Proves Digitech Search Labs builds and scales its own production healthcare web platforms—not just third-party SEO checklists.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Demonstrates real-world mastery of schema.org entity graphs, Core Web Vitals, and multi-city local SEO architecture.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Directly reinforces medical domain authority across our client portfolio in Delhi-NCR and pan-India.</span>
            </li>
          </ul>
        </section>

        <footer className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900/80 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white">Need a High-Speed Clinic Site or Directory?</h2>
            <p className="text-sm text-slate-300">
              Request a free 48-hour technical SEO &amp; GEO architecture review.
            </p>
          </div>
          <a
            href="https://wa.me/918368889293?text=Hi%20Digitech%20Search%20Labs%2C%20I%20saw%20HomeoDoctors.in%20and%20would%20like%20to%20discuss%20our%20website%20and%20SEO."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition shrink-0"
          >
            Start a Conversation
            <ArrowRight className="w-4 h-4" />
          </a>
        </footer>
      </div>
    </article>
  );
}
