import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import JsonLd from './components/JsonLd'

// Pages
import HomePage from './pages/HomePage'
import MedicalClinicSEO from './pages/services/MedicalClinicSEO'
import GoogleMaps3PackSEO from './pages/services/GoogleMaps3PackSEO'
import ArchiveDigitizationSEO from './pages/services/ArchiveDigitizationSEO'
import GenerativeEngineOptimization from './pages/services/GenerativeEngineOptimization'
import GuptaClinicCaseStudy from './pages/case-studies/GuptaClinicCaseStudy'
import WorldFocusCaseStudy from './pages/case-studies/WorldFocusCaseStudy'
import About from './pages/About'
import DelhiNcrMedicalSeoGuide2026 from './pages/guides/DelhiNcrMedicalSeoGuide2026';
import HomeoDoctorsPortalCaseStudy from './pages/case-studies/HomeoDoctorsPortalCaseStudy';

export default function App() {
  return (
    <Router>
      <JsonLd />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/medical-clinic-seo" element={<MedicalClinicSEO />} />
        <Route path="/services/google-maps-3-pack-seo" element={<GoogleMaps3PackSEO />} />
        <Route path="/services/archive-digitization-publishing-seo" element={<ArchiveDigitizationSEO />} />
        <Route path="/services/generative-engine-optimization" element={<GenerativeEngineOptimization />} />
        <Route path="/case-studies/gupta-homeopathic-skin-clinic" element={<GuptaClinicCaseStudy />} />
        <Route path="/case-studies/world-focus-archive-modernization" element={<WorldFocusCaseStudy />} />
        <Route path="/about" element={<About />} />
              <Route path="/guides/delhi-ncr-medical-clinic-seo-geo-2026" element={<DelhiNcrMedicalSeoGuide2026 />} />
              <Route path="/case-studies/homeodoctors-india-portal" element={<HomeoDoctorsPortalCaseStudy />} />
      </Routes>
      <Footer />
    </Router>
  )
}
