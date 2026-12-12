import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">Digitech Search Labs</h4>
            <p className="text-slate-300 text-sm">Advanced SEO solutions for medical clinics, digital archives, local search, and generative search engines.</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Services</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services/medical-clinic-seo" className="text-slate-300 hover:text-slate-100 transition">
                  Medical Clinic SEO
                </Link>
              </li>
              <li>
                <Link to="/services/google-maps-3pack" className="text-slate-300 hover:text-slate-100 transition">
                  Google Maps 3-Pack
                </Link>
              </li>
              <li>
                <Link to="/services/archive-digitization" className="text-slate-300 hover:text-slate-100 transition">
                  Archive Digitization
                </Link>
              </li>
              <li>
                <Link to="/services/generative-engine-optimization" className="text-slate-300 hover:text-slate-100 transition">
                  Generative Engine Optimization
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Resources</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-slate-300 hover:text-slate-100 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/case-studies/gupta-clinic" className="text-slate-300 hover:text-slate-100 transition">
                  Case Studies
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-slate-300 hover:text-slate-100 transition">
                  Sitemap
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="text-slate-300 hover:text-slate-100 transition">
                  AI Agent Index
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">Contact</h5>
            <p className="text-slate-300 text-sm mb-2">
              Email: <a href="mailto:hello@digitechsearchlabs.com" className="text-slate-300 hover:text-slate-100 transition">hello@digitechsearchlabs.com</a>
            </p>
            <p className="text-slate-300 text-sm">
              Phone: <a href="tel:+919876543210" className="text-slate-300 hover:text-slate-100 transition">+91 98765 43210</a>
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-300 text-sm mb-4 md:mb-0">© 2026 Digitech Search Labs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" aria-label="LinkedIn" className="text-slate-300 hover:text-slate-100 transition">LinkedIn</a>
            <a href="#" aria-label="Twitter" className="text-slate-300 hover:text-slate-100 transition">Twitter</a>
            <a href="#" aria-label="GitHub" className="text-slate-300 hover:text-slate-100 transition">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
