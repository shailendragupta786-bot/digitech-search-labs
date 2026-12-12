import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="section-container py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold mb-4">Digitech Search Labs</h3>
            <p className="text-slate-400 text-sm mb-4">
              A specialized unit of Digitech Computers, Est. 1997 in Shakarpur, Delhi-110092.
            </p>
            <p className="text-slate-500 text-xs">
              Transitioning enterprise IT infrastructure expertise into search and AI visibility engineering.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="/services/medical-clinic-seo" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  Medical Clinic SEO
                </a>
              </li>
              <li>
                <a href="/services/google-maps-3-pack-seo" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  Google Maps 3-Pack
                </a>
              </li>
              <li>
                <a href="/services/archive-digitization-publishing-seo" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  Archive Digitization
                </a>
              </li>
              <li>
                <a href="/services/generative-engine-optimization" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  Generative Engine Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* Case Studies */}
          <div>
            <h4 className="text-white font-semibold mb-4">Case Studies</h4>
            <ul className="space-y-2">
              <li>
                <a href="/case-studies/gupta-homeopathic-skin-clinic" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  Gupta Clinic 3-Pack
                </a>
              </li>
              <li>
                <a href="/case-studies/world-focus-archive-modernization" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  World Focus Archive
                </a>
              </li>
              <li>
                <a href="/about" className="text-slate-400 hover:text-emerald-500 text-sm transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-sm hover:text-emerald-500 transition-colors">
                    <a href="tel:+918368889293">+91 8368889293</a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-sm hover:text-emerald-500 transition-colors">
                    <a href="mailto:contact@digitechsearchlabs.com">contact@digitechsearchlabs.com</a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400 text-sm">Shakarpur, Delhi-110092</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Digitech Search Labs. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
