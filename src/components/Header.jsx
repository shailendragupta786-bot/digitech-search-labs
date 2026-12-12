import { Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  return (
    <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 backdrop-blur-sm bg-opacity-95">
      <nav className="section-container flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <picture>
            <source srcSet="/logo.webp" type="image/webp" />
            <img 
              src="/logo.png" 
              alt="Digitech Search Labs Logo" 
              width="40"
              height="40"
              fetchpriority="high"
              loading="eager"
              className="h-10 w-auto object-contain"
            />
          </picture>
          <div className="flex flex-col">
            <h1 className="text-lg md:text-xl font-bold text-white">DIGITECH SEARCH LABS</h1>
            <p className="text-xs text-slate-300">A Specialized Unit of Digitech Computers (Est. 1997)</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {/* Services Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-emerald-500 transition-colors font-medium px-3 py-2 flex items-center gap-1">
              Services
              <ChevronDown size={16} />
            </button>
            <div className="absolute left-0 top-full mt-0 bg-slate-900 border border-slate-800 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-56 py-2">
              <Link to="/services/medical-clinic-seo" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                Medical Clinic SEO
              </Link>
              <Link to="/services/google-maps-3-pack-seo" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                Google Maps 3-Pack
              </Link>
              <Link to="/services/archive-digitization-publishing-seo" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                Archive Digitization
              </Link>
              <Link to="/services/generative-engine-optimization" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                Generative Engine Opt.
              </Link>
            </div>
          </div>

          {/* Case Studies Dropdown */}
          <div className="relative group">
            <button className="text-slate-300 hover:text-emerald-500 transition-colors font-medium px-3 py-2 flex items-center gap-1">
              Case Studies
              <ChevronDown size={16} />
            </button>
            <div className="absolute left-0 top-full mt-0 bg-slate-900 border border-slate-800 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 w-56 py-2">
              <Link to="/case-studies/gupta-homeopathic-skin-clinic" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                Gupta Clinic 3-Pack
              </Link>
              <Link to="/case-studies/world-focus-archive-modernization" className="block px-4 py-2 text-slate-300 hover:text-emerald-500 hover:bg-slate-800 transition-colors text-sm">
                World Focus Archive
              </Link>
            </div>
          </div>

          {/* About */}
          <Link
            to="/about"
            className="text-slate-300 hover:text-emerald-500 transition-colors font-medium px-3 py-2"
          >
            About
          </Link>

          {/* Contact */}
          <a
            href="tel:+918368889293"
            className="text-slate-300 hover:text-emerald-500 transition-colors font-medium px-3 py-2"
          >
            Contact
          </a>

          <a
            href="mailto:contact@digitechsearchlabs.com"
            className="btn-primary ml-2"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900">
          <div className="section-container py-4 flex flex-col gap-2">
            {/* Services Mobile */}
            <div>
              <button
                onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                className="w-full text-left text-slate-300 hover:text-emerald-500 transition-colors font-medium py-2 px-2 flex items-center justify-between"
              >
                Services
                <ChevronDown size={16} className={`transform ${openDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'services' && (
                <div className="pl-4 py-2 space-y-1">
                  <Link
                    to="/services/medical-clinic-seo"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Medical Clinic SEO
                  </Link>
                  <Link
                    to="/services/google-maps-3-pack-seo"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Google Maps 3-Pack
                  </Link>
                  <Link
                    to="/services/archive-digitization-publishing-seo"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Archive Digitization
                  </Link>
                  <Link
                    to="/services/generative-engine-optimization"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Generative Engine Opt.
                  </Link>
                </div>
              )}
            </div>

            {/* Case Studies Mobile */}
            <div>
              <button
                onClick={() => setOpenDropdown(openDropdown === 'cases' ? null : 'cases')}
                className="w-full text-left text-slate-300 hover:text-emerald-500 transition-colors font-medium py-2 px-2 flex items-center justify-between"
              >
                Case Studies
                <ChevronDown size={16} className={`transform ${openDropdown === 'cases' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'cases' && (
                <div className="pl-4 py-2 space-y-1">
                  <Link
                    to="/case-studies/gupta-homeopathic-skin-clinic"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    Gupta Clinic 3-Pack
                  </Link>
                  <Link
                    to="/case-studies/world-focus-archive-modernization"
                    className="block text-slate-300 hover:text-emerald-500 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    World Focus Archive
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/about"
              className="text-slate-300 hover:text-emerald-500 transition-colors font-medium py-2 px-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            
            <a
              href="tel:+918368889293"
              className="text-slate-300 hover:text-emerald-500 transition-colors font-medium py-2 px-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>

            <a
              href="mailto:contact@digitechsearchlabs.com"
              className="btn-primary w-full mt-2"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
